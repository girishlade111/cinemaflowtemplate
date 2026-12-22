import React from "react";
import Link from "next/link";
import { notFound } from "next/navigation";
import type { Metadata } from "next";
import { ArrowLeft } from "lucide-react";
import { getPublishedProjects, getServiceBySlug, services } from "@/lib/content";
import { MediaFrame } from "@/components/ui/MediaFrame";
import { Tag } from "@/components/ui/Tag";
import { ProjectCard } from "@/components/portfolio/ProjectCard";
import { ServiceCard } from "@/components/services/ServiceCard";
import { FAQAccordion } from "@/components/shared/FAQAccordion";
import { ProjectInquiryForm } from "@/components/forms/ProjectInquiryForm";

export async function generateStaticParams() {
  return services.map((s) => ({ slug: s.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const service = getServiceBySlug(slug);
  if (!service) return { title: "Service Not Found" };
  return { title: service.seoTitle, description: service.seoDescription };
}

export default async function ServiceDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const service = getServiceBySlug(slug);
  if (!service) notFound();

  const relatedProjects = getPublishedProjects().filter((p) =>
    service.relatedProjectIds.includes(p.id)
  );
  const relatedServices = services.filter((s) => service.relatedServiceIds.includes(s.id));

  return (
    <>
      <section className="section">
        <div className="container stack-10">
          <Link href="/services" className="editorial-link" style={{ width: "fit-content" }}>
            <ArrowLeft size={14} aria-hidden="true" />
            <span>All services</span>
          </Link>

          <div className="split-grid">
            <div className="stack-6">
              <p className="type-eyebrow">Capability</p>
              <h1 className="type-display-l">{service.name}</h1>
              <p className="type-body-large">{service.summary}</p>
              <div className="stack-3">
                <p className="type-metadata">Ideal partners</p>
                <div className="row-wrap" style={{ gap: "var(--space-2)" }}>
                  {service.audience.map((a) => (
                    <Tag key={a}>{a}</Tag>
                  ))}
                </div>
              </div>
            </div>
            <MediaFrame media={service.coverImage} aspectRatio="16 / 10" priority />
          </div>

          <div className="split-grid-asymmetric">
            <div className="stack-8">
              <div className="stack-4">
                <h2 className="type-section-heading">Overview</h2>
                {service.longDescription.map((para, i) => (
                  <p key={i} className="type-body-large measure">{para}</p>
                ))}
              </div>
              <div className="stack-4">
                <h2 className="type-section-heading">Workflow</h2>
                <div className="index-list">
                  {service.process.map((step) => (
                    <div key={step.step} className="stack-2" style={{ paddingBlock: "var(--space-4)", borderBottom: "1px solid var(--color-border)" }}>
                      <div className="row-wrap" style={{ gap: "var(--space-4)" }}>
                        <span className="type-metadata" style={{ color: "var(--color-accent)" }}>{step.step}</span>
                        <h3 className="type-card-heading">{step.title}</h3>
                      </div>
                      <p className="type-body-small" style={{ paddingLeft: "2rem" }}>{step.description}</p>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            <aside className="surface-card stack-4" style={{ padding: "var(--space-6)" }}>
              <h2 className="type-card-heading">Standard Deliverables</h2>
              <ul className="stack-3" style={{ paddingLeft: "1.1rem", color: "var(--color-text-secondary)", fontSize: "var(--text-body-small)" }}>
                {service.deliverables.map((d) => (
                  <li key={d}>{d}</li>
                ))}
              </ul>
            </aside>
          </div>
        </div>
      </section>

      {relatedProjects.length > 0 && (
        <section className="section section-subtle">
          <div className="container stack-10">
            <h2 className="type-display-m">Related productions</h2>
            <div className="cards-2">
              {relatedProjects.map((p) => (
                <ProjectCard key={p.id} project={p} />
              ))}
            </div>
          </div>
        </section>
      )}

      <section className="section">
        <div className="container split-grid-asymmetric">
          <div className="stack-4">
            <p className="type-eyebrow">FAQ</p>
            <h2 className="type-section-heading">{service.name} questions</h2>
          </div>
          <FAQAccordion items={service.faqs} />
        </div>
      </section>

      {relatedServices.length > 0 && (
        <section className="section section-subtle">
          <div className="container stack-10">
            <h2 className="type-display-m">Complementary capabilities</h2>
            <div className="cards-2">
              {relatedServices.map((s) => (
                <ServiceCard key={s.id} service={s} />
              ))}
            </div>
          </div>
        </section>
      )}

      <section className="section">
        <div className="container split-grid-asymmetric">
          <div className="stack-4">
            <p className="type-eyebrow">Inquire</p>
            <h2 className="type-display-m">Plan a {service.name.toLowerCase()} brief</h2>
          </div>
          <div className="surface-card" style={{ padding: "var(--space-6)" }}>
            <ProjectInquiryForm />
          </div>
        </div>
      </section>
    </>
  );
}
