import React from "react";
import Link from "next/link";
import type { Metadata } from "next";
import { ArrowUpRight } from "lucide-react";
import {
  btsGallery,
  getFeaturedProjects,
  getPublishedArticles,
  projectCategories,
  services,
} from "@/lib/content";
import { ShowreelTrigger } from "@/components/media/ShowreelTrigger";
import { ProjectCard } from "@/components/portfolio/ProjectCard";
import { BTSGallery } from "@/components/shared/BTSGallery";
import { ArticleCard } from "@/components/journal/ArticleCard";

export const metadata: Metadata = {
  title: "Home 03: Motion Reel",
  description: "Motion-led filmmaker homepage with looping ambient reel preview and gallery.",
};

export default function Home03Page() {
  const featured = getFeaturedProjects();
  const articles = getPublishedArticles().slice(0, 3);

  return (
    <>
      <section style={{ position: "relative", minHeight: "82vh", display: "flex", alignItems: "flex-end", overflow: "hidden" }}>
        <video
          autoPlay
          muted
          loop
          playsInline
          preload="metadata"
          poster="/assets/optimized/hero-studio-set.webp"
          aria-hidden="true"
          style={{
            position: "absolute",
            inset: 0,
            width: "100%",
            height: "100%",
            objectFit: "cover",
            opacity: 0.48,
          }}
        >
          <source src="/assets/videos/slatehouse-reel.webm" type="video/webm" />
          <source src="/assets/videos/slatehouse-reel.mp4" type="video/mp4" />
        </video>
        <div
          aria-hidden="true"
          style={{
            position: "absolute",
            inset: 0,
            background:
              "linear-gradient(to top, rgba(16,17,19,0.96) 0%, rgba(16,17,19,0.45) 55%, rgba(16,17,19,0.5) 100%)",
          }}
        />
        <div className="container stack-6" style={{ position: "relative", zIndex: 2, paddingBlock: "var(--space-16)" }}>
          <p className="type-eyebrow">Motion Variant 03 | Preview Reel</p>
          <h1 className="type-display-xl" style={{ maxWidth: "14ch" }}>
            Moving images with quiet gravity.
          </h1>
          <div className="row-wrap">
            <ShowreelTrigger label="Open full reel player" variant="primary" size="lg" />
            <Link href="/work" className="btn btn-secondary btn-lg">
              <span>Explore work</span>
              <ArrowUpRight size={16} aria-hidden="true" />
            </Link>
          </div>
          <p className="type-metadata">
            Ambient background loop built locally from authorized stills; automatically simplified under reduced motion.
          </p>
        </div>
      </section>

      <section className="section">
        <div className="container stack-8">
          <div className="row-between">
            <h2 className="type-section-heading">Production categories</h2>
            <Link href="/work" className="editorial-link">Filter archive</Link>
          </div>
          <div className="row-wrap" style={{ gap: "var(--space-3)" }}>
            {projectCategories.map((cat) => (
              <Link key={cat.id} href={`/work?category=${cat.slug}`} className="btn btn-secondary">
                {cat.name}
              </Link>
            ))}
          </div>
        </div>
      </section>

      <section className="section section-subtle">
        <div className="container stack-10">
          <div className="section-header">
            <h2 className="type-display-m">Selected frames</h2>
            <Link href="/work/grid" className="editorial-link">Compact grid</Link>
          </div>
          <div className="cards-2">
            {featured.map((project) => (
              <ProjectCard key={project.id} project={project} />
            ))}
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container stack-8">
          <div className="section-header">
            <div className="stack-2">
              <p className="type-eyebrow">Behind The Lens</p>
              <h2 className="type-display-m">On set &amp; finishing rooms</h2>
            </div>
            <Link href="/about" className="editorial-link">Studio overview</Link>
          </div>
          <BTSGallery frames={btsGallery} />
        </div>
      </section>

      <section className="section section-subtle">
        <div className="container stack-10">
          <h2 className="type-display-m">Capabilities</h2>
          <div className="cards-3">
            {services.slice(0, 3).map((s, idx) => (
              <Link key={s.id} href={`/services/${s.slug}`} className="surface-card stack-4" style={{ padding: "var(--space-6)" }}>
                <span className="type-metadata" style={{ color: "var(--color-accent)" }}>0{idx + 1}</span>
                <h3 className="type-card-heading">{s.name}</h3>
                <p className="type-body-small">{s.summary}</p>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container stack-10">
          <div className="section-header">
            <h2 className="type-display-m">Journal</h2>
            <Link href="/journal" className="editorial-link">All dispatches</Link>
          </div>
          <div className="cards-3">
            {articles.map((a) => (
              <ArticleCard key={a.id} article={a} />
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
