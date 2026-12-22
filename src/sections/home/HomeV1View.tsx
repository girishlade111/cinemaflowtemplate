import React from "react";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import {
  getFeaturedProjects,
  getPublishedArticles,
  partners,
  services,
  teamMembers,
  testimonials,
} from "@/lib/content";
import { Reveal } from "@/components/motion/Reveal";
import { ShowreelTrigger } from "@/components/media/ShowreelTrigger";
import { ProjectCard } from "@/components/portfolio/ProjectCard";
import { ClientStrip } from "@/components/shared/ClientStrip";
import { ServiceCard } from "@/components/services/ServiceCard";
import { TeamCard } from "@/components/team/TeamCard";
import { ArticleCard } from "@/components/journal/ArticleCard";
import { ProjectInquiryForm } from "@/components/forms/ProjectInquiryForm";

export function HomeV1View() {
  const featured = getFeaturedProjects();
  const recentArticles = getPublishedArticles().slice(0, 3);

  return (
    <>
      {/* Hero */}
      <section className="film-grain" style={{ position: "relative", paddingTop: "var(--space-10)", paddingBottom: "var(--space-16)" }}>
        <div className="container stack-10">
          <div className="row-between" style={{ alignItems: "flex-end" }}>
            <div className="stack-5" style={{ maxWidth: "56rem" }}>
              <p className="type-eyebrow">Independent Film Production</p>
              <h1 className="type-display-xl">
                Measured cinema <span className="muted-phrase">built to linger.</span>
              </h1>
            </div>
            <div className="stack-5" style={{ maxWidth: "24rem" }}>
              <p className="type-body">
                Slatehouse directs and finishes commercial films, observational documentaries, and music videos across Los Angeles, London, and Tokyo.
              </p>
              <div className="row-wrap">
                <Link href="/contact" className="btn btn-primary btn-lg">
                  <span>Start a project</span>
                  <ArrowUpRight size={16} aria-hidden="true" />
                </Link>
                <ShowreelTrigger label="Play reel" variant="secondary" size="lg" />
              </div>
            </div>
          </div>

          <div
            className="media-frame"
            style={{
              aspectRatio: "16 / 9",
              border: "1px solid var(--color-border-subtle)",
            }}
          >
            <img
              src="/assets/optimized/hero-studio-set.webp"
              alt="Film crew operating camera and studio lighting rig on a darkened soundstage"
              width={1600}
              height={900}
              loading="eager"
              fetchPriority="high"
            />
          </div>
        </div>
      </section>

      <ClientStrip partners={partners} />

      {/* Selected Work */}
      <section className="section">
        <div className="container">
          <div className="section-header">
            <div className="stack-3">
              <p className="type-eyebrow">Selected Work</p>
              <h2 className="type-display-m">Recent commissions &amp; studies</h2>
            </div>
            <Link href="/work" className="editorial-link">
              <span>View full archive</span>
              <ArrowUpRight size={15} aria-hidden="true" />
            </Link>
          </div>
          <div className="cards-2">
            {featured.map((project, idx) => (
              <Reveal key={project.id} delay={idx * 0.06}>
                <ProjectCard project={project} aspectRatio="16 / 10" />
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* Capabilities */}
      <section className="section section-subtle">
        <div className="container">
          <div className="section-header">
            <div className="stack-3">
              <p className="type-eyebrow">Capabilities</p>
              <h2 className="type-display-m">From script treatment to theatrical master</h2>
            </div>
            <Link href="/services" className="editorial-link">
              <span>Explore all services</span>
              <ArrowUpRight size={15} aria-hidden="true" />
            </Link>
          </div>
          <div className="cards-2">
            {services.slice(0, 4).map((service, idx) => (
              <Reveal key={service.id} delay={idx * 0.05}>
                <ServiceCard service={service} index={idx} />
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* Studio Process & Methodology */}
      <section className="section">
        <div className="container split-grid">
          <Reveal className="stack-6">
            <p className="type-eyebrow">Methodology</p>
            <h2 className="type-display-l">
              Small crews. <span className="muted-phrase">Deliberate light.</span>
            </h2>
            <p className="type-body-large measure">
              Every commission pairs one accountable executive producer with a dedicated director and finishing lead so creative intent survives schedule pressure intact.
            </p>
            <Link href="/about" className="btn btn-secondary" style={{ width: "fit-content" }}>
              <span>About the studio</span>
              <ArrowUpRight size={16} aria-hidden="true" />
            </Link>
          </Reveal>
          <Reveal delay={0.1}>
            <div className="index-list">
              {[
                { num: "01", title: "Development & Pre-Light", copy: "Shot listing, lens tests, and transparent line-item schedules." },
                { num: "02", title: "Principal Photography", copy: "Disciplined location and soundstage units with on-set look preview." },
                { num: "03", title: "Editorial & Story Lock", copy: "Sound-first assembly pacing built to serve the brief." },
                { num: "04", title: "Color, Mix & Delivery", copy: "Calibrated HDR/SDR grades, theatrical stems, and archive QC." },
              ].map((step) => (
                <div key={step.num} style={{ paddingBlock: "var(--space-5)", borderBottom: "1px solid var(--color-border)" }} className="stack-2">
                  <div className="row-wrap" style={{ gap: "var(--space-4)" }}>
                    <span className="type-metadata" style={{ color: "var(--color-accent)" }}>{step.num}</span>
                    <h3 className="type-card-heading">{step.title}</h3>
                  </div>
                  <p className="type-body-small" style={{ paddingLeft: "2rem" }}>{step.copy}</p>
                </div>
              ))}
            </div>
          </Reveal>
        </div>
      </section>

      {/* Team */}
      <section className="section section-subtle">
        <div className="container">
          <div className="section-header">
            <div className="stack-3">
              <p className="type-eyebrow">Leadership (Demo)</p>
              <h2 className="type-display-m">Directors, producers &amp; finishing leads</h2>
            </div>
            <Link href="/team" className="editorial-link">
              <span>Meet the full team</span>
              <ArrowUpRight size={15} aria-hidden="true" />
            </Link>
          </div>
          <div className="cards-4">
            {teamMembers.map((member) => (
              <TeamCard key={member.id} member={member} />
            ))}
          </div>
        </div>
      </section>

      {/* Demo Testimonials */}
      <section className="section">
        <div className="container stack-10">
          <p className="type-eyebrow">Client Notes (Labeled Demonstration Quotes)</p>
          <div className="cards-2">
            {testimonials.map((item) => (
              <blockquote key={item.id} className="surface-card stack-6" style={{ padding: "var(--space-8)" }}>
                <p style={{ fontFamily: "var(--font-display)", fontSize: "clamp(1.25rem, 2vw, 1.5rem)", lineHeight: 1.4, color: "var(--color-text-primary)" }}>
                  &ldquo;{item.quote}&rdquo;
                </p>
                <footer className="stack-2" style={{ gap: "0.15rem" }}>
                  <cite style={{ fontStyle: "normal", fontWeight: 600, fontSize: "var(--text-body-small)" }}>
                    {item.authorName}
                  </cite>
                  <span className="type-metadata">
                    {item.role} | {item.organization}
                  </span>
                </footer>
              </blockquote>
            ))}
          </div>
        </div>
      </section>

      {/* Recent Journal */}
      <section className="section section-subtle">
        <div className="container">
          <div className="section-header">
            <div className="stack-3">
              <p className="type-eyebrow">Journal</p>
              <h2 className="type-display-m">Production notes &amp; field essays</h2>
            </div>
            <Link href="/journal" className="editorial-link">
              <span>Read all notes</span>
              <ArrowUpRight size={15} aria-hidden="true" />
            </Link>
          </div>
          <div className="cards-3">
            {recentArticles.map((article) => (
              <ArticleCard key={article.id} article={article} />
            ))}
          </div>
        </div>
      </section>

      {/* Project Inquiry */}
      <section className="section">
        <div className="container split-grid-asymmetric">
          <div className="stack-6">
            <p className="type-eyebrow">Commission Inquiry</p>
            <h2 className="type-display-l">
              Tell us about <span className="muted-phrase">the film.</span>
            </h2>
            <p className="type-body-large measure">
              Share your rough schedule, target deliverables, and creative direction. This local build validates submissions via a development-mode API adapter.
            </p>
          </div>
          <div className="surface-card" style={{ padding: "var(--space-6)" }}>
            <ProjectInquiryForm />
          </div>
        </div>
      </section>
    </>
  );
}
