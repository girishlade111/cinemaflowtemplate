import React from "react";
import Link from "next/link";
import { notFound } from "next/navigation";
import type { Metadata } from "next";
import { ArrowLeft } from "lucide-react";
import { careerRoles, getCareerBySlug } from "@/lib/content";
import { Tag } from "@/components/ui/Tag";
import { CareerApplicationForm } from "@/components/forms/CareerApplicationForm";

export async function generateStaticParams() {
  return careerRoles.map((r) => ({ slug: r.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const role = getCareerBySlug(slug);
  if (!role) return { title: "Role Not Found" };
  return { title: role.title, description: role.summary };
}

export default async function CareerDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const role = getCareerBySlug(slug);
  if (!role) notFound();

  return (
    <section className="section">
      <div className="container stack-10">
        <Link href="/careers" className="editorial-link" style={{ width: "fit-content" }}>
          <ArrowLeft size={14} aria-hidden="true" />
          <span>All sample roles</span>
        </Link>

        <div className="stack-4" style={{ maxWidth: "48rem" }}>
          <div className="row-wrap" style={{ gap: "var(--space-2)" }}>
            <Tag variant="accent">{role.department}</Tag>
            <Tag>{role.employmentType}</Tag>
            <Tag>{role.workArrangement}</Tag>
          </div>
          <h1 className="type-display-l">{role.title}</h1>
          <p className="type-body-large">{role.summary}</p>
          <p className="type-metadata">{role.location} | {role.experience} | {role.compensationNote}</p>
        </div>

        <div className="split-grid-asymmetric">
          <div className="stack-8">
            <div className="stack-3">
              <h2 className="type-section-heading">Responsibilities</h2>
              <ul className="stack-2" style={{ paddingLeft: "1.2rem", color: "var(--color-text-secondary)" }}>
                {role.responsibilities.map((item) => <li key={item}>{item}</li>)}
              </ul>
            </div>
            <div className="stack-3">
              <h2 className="type-section-heading">Required qualifications</h2>
              <ul className="stack-2" style={{ paddingLeft: "1.2rem", color: "var(--color-text-secondary)" }}>
                {role.requiredQualifications.map((item) => <li key={item}>{item}</li>)}
              </ul>
            </div>
            <div className="stack-3">
              <h2 className="type-section-heading">Preferred experience</h2>
              <ul className="stack-2" style={{ paddingLeft: "1.2rem", color: "var(--color-text-secondary)" }}>
                {role.preferredQualifications.map((item) => <li key={item}>{item}</li>)}
              </ul>
            </div>
            <div className="stack-3">
              <h2 className="type-section-heading">Tools</h2>
              <div className="row-wrap" style={{ gap: "var(--space-2)" }}>
                {role.tools.map((tool) => <Tag key={tool}>{tool}</Tag>)}
              </div>
            </div>
          </div>

          <aside className="surface-card" style={{ padding: "var(--space-6)" }}>
            <h2 className="type-card-heading" style={{ marginBottom: "var(--space-4)" }}>
              Demo Application Form
            </h2>
            <CareerApplicationForm roleSlug={role.slug} roleTitle={role.title} />
          </aside>
        </div>
      </div>
    </section>
  );
}
