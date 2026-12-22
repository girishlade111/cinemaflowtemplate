import React from "react";
import Link from "next/link";
import type { Metadata } from "next";
import { ArrowUpRight } from "lucide-react";
import { btsGallery, careerRoles } from "@/lib/content";
import { Tag } from "@/components/ui/Tag";
import { BTSGallery } from "@/components/shared/BTSGallery";

export const metadata: Metadata = {
  title: "Careers",
  description: "Studio culture, values, and labeled demonstration role descriptions.",
};

export default function CareersPage() {
  return (
    <>
      <section className="section">
        <div className="container stack-12">
          <div className="stack-4" style={{ maxWidth: "48rem" }}>
            <p className="type-eyebrow">Careers (Demo Listings)</p>
            <h1 className="type-display-xl">
              Craft with <span className="muted-phrase">calm teams.</span>
            </h1>
            <p className="type-body-large measure">
              These listings are demonstration records illustrating a complete hiring archive. No live recruitment process is attached to this local build.
            </p>
          </div>

          <div className="cards-3">
            {[
              { title: "Senior Accountability", body: "Small, experienced units where craftspeople own outcomes directly." },
              { title: "Reasonable Schedules", body: "Honest turnaround buffers and wrap-time protection across shoots." },
              { title: "Shared Finishing Rooms", body: "Directors, editors, and colorists learn from each other daily." },
            ].map((val) => (
              <div key={val.title} className="surface-card stack-3" style={{ padding: "var(--space-6)" }}>
                <h2 className="type-card-heading">{val.title}</h2>
                <p className="type-body-small">{val.body}</p>
              </div>
            ))}
          </div>

          <div className="stack-6">
            <h2 className="type-display-m">Sample open roles</h2>
            <div className="index-list">
              {careerRoles.map((role) => (
                <Link key={role.id} href={`/careers/${role.slug}`} className="index-row">
                  <span className="type-metadata">{role.department}</span>
                  <div className="stack-2" style={{ gap: "0.2rem" }}>
                    <h3 className="type-card-heading">{role.title}</h3>
                    <p className="type-body-small">{role.location} | {role.workArrangement}</p>
                  </div>
                  <Tag>{role.employmentType}</Tag>
                  <ArrowUpRight size={18} aria-hidden="true" style={{ color: "var(--color-accent)" }} />
                </Link>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section className="section section-subtle">
        <div className="container stack-8">
          <h2 className="type-display-m">Inside the studios</h2>
          <BTSGallery frames={btsGallery} />
        </div>
      </section>
    </>
  );
}
