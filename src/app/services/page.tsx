import React from "react";
import type { Metadata } from "next";
import { services, sharedFaqs } from "@/lib/content";
import { ServiceCard } from "@/components/services/ServiceCard";
import { FAQAccordion } from "@/components/shared/FAQAccordion";
import { ProjectInquiryForm } from "@/components/forms/ProjectInquiryForm";

export const metadata: Metadata = {
  title: "Services & Capabilities",
  description: "Commercial production, documentary filmmaking, color grading, sound design, and post-production.",
};

export default function ServicesPage() {
  return (
    <>
      <section className="section">
        <div className="container stack-12">
          <div className="stack-4" style={{ maxWidth: "48rem" }}>
            <p className="type-eyebrow">Capabilities</p>
            <h1 className="type-display-xl">
              Production built <span className="muted-phrase">end to end.</span>
            </h1>
            <p className="type-body-large measure">
              Commission a single finishing discipline or partner with our producers from first visual treatment through broadcast and theatrical delivery.
            </p>
          </div>
          <div className="cards-3">
            {services.map((service, idx) => (
              <ServiceCard key={service.id} service={service} index={idx} />
            ))}
          </div>
        </div>
      </section>

      <section className="section section-subtle">
        <div className="container split-grid-asymmetric">
          <div className="stack-3">
            <p className="type-eyebrow">Workflow FAQ</p>
            <h2 className="type-display-m">Scope &amp; scheduling answers</h2>
          </div>
          <FAQAccordion items={sharedFaqs} />
        </div>
      </section>

      <section className="section">
        <div className="container split-grid-asymmetric">
          <div className="stack-4">
            <p className="type-eyebrow">Start A Brief</p>
            <h2 className="type-display-m">Request a demo scope estimate</h2>
          </div>
          <div className="surface-card" style={{ padding: "var(--space-6)" }}>
            <ProjectInquiryForm />
          </div>
        </div>
      </section>
    </>
  );
}
