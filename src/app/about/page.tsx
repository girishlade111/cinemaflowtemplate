import React from "react";
import Link from "next/link";
import type { Metadata } from "next";
import { ArrowUpRight } from "lucide-react";
import {
  btsGallery,
  offices,
  partners,
  sharedFaqs,
  teamMembers,
} from "@/lib/content";
import { MediaFrame } from "@/components/ui/MediaFrame";
import { ClientStrip } from "@/components/shared/ClientStrip";
import { TeamCard } from "@/components/team/TeamCard";
import { OfficeExplorer } from "@/components/shared/OfficeExplorer";
import { FAQAccordion } from "@/components/shared/FAQAccordion";
import { BTSGallery } from "@/components/shared/BTSGallery";

export const metadata: Metadata = {
  title: "About the Studio",
  description: "Mission, origins, leadership team, studio locations, and production FAQs.",
};

export default function AboutPage() {
  return (
    <>
      <section className="section">
        <div className="container stack-10">
          <div className="row-between" style={{ alignItems: "flex-end" }}>
            <div className="stack-4" style={{ maxWidth: "48rem" }}>
              <p className="type-eyebrow">About Slatehouse (Demo Brand)</p>
              <h1 className="type-display-xl">
                Built around <span className="muted-phrase">craft over volume.</span>
              </h1>
            </div>
            <div className="row-wrap">
              <Link href="/contact" className="btn btn-primary">
                <span>Start a project</span>
                <ArrowUpRight size={16} aria-hidden="true" />
              </Link>
              <Link href="/work" className="btn btn-secondary">View work</Link>
            </div>
          </div>

          <MediaFrame
            media={{
              src: "/assets/optimized/hero-editorial-frame.webp",
              alt: "Studio lighting rig staged for principal photography",
              width: 1600,
              height: 900,
              aspectRatio: "16 / 9",
              license: "Unsplash License",
            }}
            priority
          />
        </div>
      </section>

      <ClientStrip partners={partners} />

      <section className="section">
        <div className="container split-grid">
          <div className="stack-5">
            <p className="type-eyebrow">Origin &amp; Ethos</p>
            <h2 className="type-display-m">One room from first treatment to final master.</h2>
          </div>
          <div className="stack-4">
            <p className="type-body-large">
              Slatehouse is an independent demonstration film production house uniting direction, cinematography, color grading, and theatrical sound inside compact cross-disciplinary units.
            </p>
            <p className="type-body">
              Rather than chasing bloated crews or rushed assembly pipelines, we keep teams senior and schedules transparent so every commission lands with quiet visual discipline.
            </p>
          </div>
        </div>
      </section>

      <section className="section section-subtle">
        <div className="container stack-10">
          <div className="section-header">
            <div className="stack-2">
              <p className="type-eyebrow">People (Demo Profiles)</p>
              <h2 className="type-display-m">Leadership team</h2>
            </div>
            <Link href="/team" className="editorial-link">View directory</Link>
          </div>
          <div className="cards-4">
            {teamMembers.map((m) => (
              <TeamCard key={m.id} member={m} />
            ))}
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container stack-8">
          <div className="stack-2">
            <p className="type-eyebrow">Studio Spaces (Demo Locations)</p>
            <h2 className="type-display-m">Los Angeles, London, and Tokyo</h2>
          </div>
          <OfficeExplorer offices={offices} />
        </div>
      </section>

      <section className="section section-subtle">
        <div className="container stack-8">
          <div className="stack-2">
            <p className="type-eyebrow">Behind The Scenes</p>
            <h2 className="type-display-m">Selected local gallery stills</h2>
          </div>
          <BTSGallery frames={btsGallery} />
        </div>
      </section>

      <section className="section">
        <div className="container split-grid-asymmetric">
          <div className="stack-3">
            <p className="type-eyebrow">FAQ</p>
            <h2 className="type-display-m">Common production questions</h2>
          </div>
          <FAQAccordion items={sharedFaqs} />
        </div>
      </section>
    </>
  );
}
