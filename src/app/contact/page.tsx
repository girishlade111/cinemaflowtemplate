import React from "react";
import type { Metadata } from "next";
import { Mail, Phone } from "lucide-react";
import { siteConfig } from "@/config/site";
import { offices, sharedFaqs } from "@/lib/content";
import { ProjectInquiryForm } from "@/components/forms/ProjectInquiryForm";
import { OfficeExplorer } from "@/components/shared/OfficeExplorer";
import { FAQAccordion } from "@/components/shared/FAQAccordion";

export const metadata: Metadata = {
  title: "Contact",
  description: "Start a film production inquiry, explore demo studio locations, and review FAQs.",
};

export default function ContactPage() {
  return (
    <>
      <section className="section">
        <div className="container split-grid-asymmetric">
          <div className="stack-8">
            <div className="stack-4">
              <p className="type-eyebrow">Contact Studio</p>
              <h1 className="type-display-xl">
                Start a <span className="muted-phrase">production.</span>
              </h1>
              <p className="type-body-large measure">
                Share project goals, approximate dates, and target deliverables. This local instance uses a documented development-mode validation adapter.
              </p>
            </div>
            <div className="stack-4" style={{ paddingTop: "var(--space-6)", borderTop: "1px solid var(--color-border)" }}>
              <div className="row-wrap" style={{ gap: "var(--space-3)" }}>
                <Mail size={16} aria-hidden="true" style={{ color: "var(--color-accent)" }} />
                <a href={`mailto:${siteConfig.contactEmail}`} className="editorial-link">
                  {siteConfig.contactEmail}
                </a>
                <span className="type-metadata">(Demo email)</span>
              </div>
              <div className="row-wrap" style={{ gap: "var(--space-3)" }}>
                <Phone size={16} aria-hidden="true" style={{ color: "var(--color-accent)" }} />
                <span className="type-body-small" style={{ color: "var(--color-text-primary)" }}>
                  {siteConfig.phone}
                </span>
                <span className="type-metadata">(Demo phone)</span>
              </div>
            </div>
          </div>

          <div className="surface-card" style={{ padding: "var(--space-6)" }}>
            <ProjectInquiryForm />
          </div>
        </div>
      </section>

      <section className="section section-subtle">
        <div className="container stack-8">
          <div className="stack-2">
            <p className="type-eyebrow">Studio Locations (Demo)</p>
            <h2 className="type-display-m">Visit our prep bays &amp; suites</h2>
          </div>
          <OfficeExplorer offices={offices} />
        </div>
      </section>

      <section className="section">
        <div className="container split-grid-asymmetric">
          <div className="stack-3">
            <p className="type-eyebrow">FAQ</p>
            <h2 className="type-display-m">Before we call action</h2>
          </div>
          <FAQAccordion items={sharedFaqs} />
        </div>
      </section>
    </>
  );
}
