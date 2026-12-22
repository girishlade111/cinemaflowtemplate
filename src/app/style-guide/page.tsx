"use client";

import React, { useState } from "react";
import { ArrowUpRight, Film, Layers, Play, Sparkles, SlidersHorizontal } from "lucide-react";
import { offices, sharedFaqs, teamMembers, getPublishedProjects, getPublishedArticles, services } from "@/lib/content";
import { Button } from "@/components/ui/Button";
import { Tag } from "@/components/ui/Tag";
import { Avatar } from "@/components/ui/Avatar";
import { CustomSelect } from "@/components/ui/CustomSelect";
import { CheckboxField, FormStatus, TextareaField, TextInput } from "@/components/ui/FormFields";
import { FAQAccordion } from "@/components/shared/FAQAccordion";
import { OfficeExplorer } from "@/components/shared/OfficeExplorer";
import { ProjectCard } from "@/components/portfolio/ProjectCard";
import { ArticleCard } from "@/components/journal/ArticleCard";
import { TeamCard } from "@/components/team/TeamCard";
import { ServiceCard } from "@/components/services/ServiceCard";
import { NotificationBanner } from "@/components/feedback/NotificationBanner";
import { SiteHeader } from "@/components/layout/SiteHeader";
import { SiteFooter } from "@/components/layout/SiteFooter";
import { ShowreelTrigger } from "@/components/media/ShowreelTrigger";

const SWATCHES = [
  { name: "--color-canvas", hex: "#101113", role: "Primary ground" },
  { name: "--color-canvas-subtle", hex: "#14161A", role: "Alternating section" },
  { name: "--color-surface", hex: "#191B1F", role: "Card surface" },
  { name: "--color-surface-raised", hex: "#24262B", role: "Hover / elevated" },
  { name: "--color-text-primary", hex: "#F3F0E9", role: "Primary ink" },
  { name: "--color-text-secondary", hex: "#B4B6BE", role: "Body copy" },
  { name: "--color-text-muted", hex: "#8E929D", role: "Metadata" },
  { name: "--color-border", hex: "#303339", role: "Hairline rule" },
  { name: "--color-accent", hex: "#D6AB72", role: "Brushed brass" },
  { name: "--color-success", hex: "#79C49C", role: "Success feedback" },
  { name: "--color-error", hex: "#F08C87", role: "Error / destructive" },
];

export default function StyleGuidePage() {
  const [selectVal, setSelectVal] = useState("commercial");
  const [checked, setChecked] = useState(true);
  const project = getPublishedProjects()[0];
  const article = getPublishedArticles()[0];
  const member = teamMembers[0];
  const service = services[0];

  return (
    <div className="stack-20" style={{ paddingBottom: "var(--space-24)" }}>
      <section className="section" style={{ paddingBottom: "var(--space-8)" }}>
        <div className="container stack-4" style={{ maxWidth: "52rem" }}>
          <p className="type-eyebrow">Design System Documentation</p>
          <h1 className="type-display-xl">Slatehouse Style Guide</h1>
          <p className="type-body-large">
            Independent semantic tokens, responsive typography, accessible form primitives, navigation variants, and state examples powering every route.
          </p>
        </div>
      </section>

      {/* Colors */}
      <section className="container stack-6">
        <h2 className="type-section-heading">01. Color Tokens</h2>
        <div className="cards-4">
          {SWATCHES.map((swatch) => (
            <div key={swatch.name} className="surface-card stack-3" style={{ padding: "var(--space-3)" }}>
              <div style={{ height: "72px", borderRadius: "var(--radius-sm)", backgroundColor: swatch.hex, border: "1px solid var(--color-border)" }} />
              <div className="stack-2" style={{ gap: "0.15rem" }}>
                <code style={{ fontSize: "0.75rem", color: "var(--color-text-primary)" }}>{swatch.name}</code>
                <span className="type-metadata">{swatch.hex} | {swatch.role}</span>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Typography */}
      <section className="container stack-6">
        <h2 className="type-section-heading">02. Typography Scale (Space Grotesk + Manrope)</h2>
        <div className="surface-card stack-6" style={{ padding: "var(--space-8)" }}>
          <p className="type-display-xl">Display XL</p>
          <p className="type-display-l">Display Large</p>
          <p className="type-display-m">Display Medium</p>
          <p className="type-page-heading">Page Heading</p>
          <p className="type-section-heading">Section Heading</p>
          <p className="type-card-heading">Card Heading</p>
          <p className="type-body-large measure">Body Large: Measured editorial copy engineered for calm dark-background readability.</p>
          <p className="type-body measure">Body Regular: Standard supporting copy across project briefs and studio notes.</p>
          <p className="type-metadata">Metadata / Eyebrow Label</p>
        </div>
      </section>

      {/* Spacing & Radii */}
      <section className="container stack-6">
        <h2 className="type-section-heading">03. Spacing Scale &amp; Radii</h2>
        <div className="surface-card stack-3" style={{ padding: "var(--space-6)" }}>
          {[4, 8, 12, 16, 24, 32, 48, 64, 96].map((px) => (
            <div key={px} className="row-wrap" style={{ gap: "var(--space-4)" }}>
              <span className="type-metadata" style={{ width: "4rem" }}>{px}px</span>
              <div style={{ height: "10px", width: `${Math.min(px * 2.4, 320)}px`, backgroundColor: "var(--color-accent)", borderRadius: "var(--radius-sm)" }} />
            </div>
          ))}
        </div>
      </section>

      {/* Buttons, Tags, Icons, Avatars */}
      <section className="container stack-8">
        <h2 className="type-section-heading">04. Buttons, Tags, Icons &amp; Avatars</h2>
        <div className="surface-card stack-6" style={{ padding: "var(--space-6)" }}>
          <div className="row-wrap" style={{ gap: "var(--space-3)" }}>
            <Button variant="primary">Primary</Button>
            <Button variant="secondary">Secondary</Button>
            <Button variant="ghost">Ghost</Button>
            <Button variant="destructive">Destructive</Button>
            <Button variant="primary" loading>Loading</Button>
            <Button variant="secondary" disabled>Disabled</Button>
            <Button variant="icon" aria-label="Play preview"><Play size={16} aria-hidden="true" /></Button>
            <ShowreelTrigger label="Open Reel" size="md" />
          </div>
          <div className="row-wrap" style={{ gap: "var(--space-3)" }}>
            <Tag>Documentary</Tag>
            <Tag variant="accent">Featured</Tag>
            <span className="editorial-link">Editorial link <ArrowUpRight size={14} aria-hidden="true" /></span>
          </div>
          <div className="row-wrap" style={{ gap: "var(--space-4)" }}>
            <Film size={20} aria-hidden="true" style={{ color: "var(--color-accent)" }} />
            <Layers size={20} aria-hidden="true" />
            <SlidersHorizontal size={20} aria-hidden="true" />
            <Sparkles size={20} aria-hidden="true" />
            <Avatar name="Elena Vance" src={member.portrait.src} size="sm" />
            <Avatar name="Marcus Chen" size="md" />
            <Avatar name="Priya Nair" size="lg" />
          </div>
        </div>
      </section>

      {/* Forms */}
      <section className="container stack-6">
        <h2 className="type-section-heading">05. Accessible Form Controls (No Native Select)</h2>
        <div className="surface-card stack-6" style={{ padding: "var(--space-6)" }}>
          <div className="cards-2">
            <TextInput label="Default text input" name="sg-text" placeholder="Enter production title" />
            <TextInput label="Invalid text input" name="sg-err" defaultValue="bad-email" error="Enter a valid email address." />
          </div>
          <div className="cards-2">
            <CustomSelect
              label="Custom ARIA listbox select"
              name="sg-select"
              value={selectVal}
              onChange={setSelectVal}
              options={[
                { value: "commercial", label: "Commercial Production" },
                { value: "documentary", label: "Documentary Film" },
                { value: "color-grading", label: "Color Grading" },
              ]}
            />
            <TextareaField label="Textarea" name="sg-area" rows={3} placeholder="Share brief details..." />
          </div>
          <CheckboxField
            label="Checked confirmation state"
            checked={checked}
            onChange={(e) => setChecked(e.target.checked)}
          />
          <div className="cards-3">
            <FormStatus tone="info" title="Info state" message="Local development adapter ready." />
            <FormStatus tone="success" title="Success state" message="Record validated successfully." />
            <FormStatus tone="error" title="Error state" message="Check highlighted fields." />
          </div>
        </div>
      </section>

      {/* Banners */}
      <section className="container stack-4">
        <h2 className="type-section-heading">06. Notification Banner Variants</h2>
        <div className="stack-3" style={{ border: "1px solid var(--color-border)", borderRadius: "var(--radius-md)", overflow: "hidden" }}>
          <NotificationBanner id="sg-ann" variant="announcement" label="Announcement" message="New documentary reel preview added locally." ctaLabel="Inspect" ctaHref="/home/03" />
          <NotificationBanner id="sg-upd" variant="update" label="Studio Update" message="Tokyo finishing suite demo profile updated." />
          <NotificationBanner id="sg-cmp" variant="campaign" label="Booking Note" message="Sample Q2 availability window for demonstration." ctaLabel="Inquire" ctaHref="/contact" />
        </div>
      </section>

      {/* Cards */}
      <section className="container stack-6">
        <h2 className="type-section-heading">07. Domain Cards</h2>
        <div className="cards-2">
          <ProjectCard project={project} />
          <ArticleCard article={article} />
          <ServiceCard service={service} index={0} />
          <TeamCard member={member} />
        </div>
      </section>

      {/* Interactive patterns */}
      <section className="container stack-6">
        <h2 className="type-section-heading">08. Accordion &amp; Office Carousel</h2>
        <FAQAccordion items={sharedFaqs.slice(0, 3)} />
        <OfficeExplorer offices={offices} />
      </section>

      {/* Header & Footer variants */}
      <section className="container stack-6">
        <h2 className="type-section-heading">09. Header Variants (A, B, C)</h2>
        <div className="stack-4">
          <div style={{ border: "1px solid var(--color-border)", borderRadius: "var(--radius-sm)", overflow: "hidden" }}>
            <SiteHeader variant="a" forceStatic />
          </div>
          <div style={{ border: "1px solid var(--color-border)", borderRadius: "var(--radius-sm)", overflow: "hidden" }}>
            <SiteHeader variant="b" forceStatic />
          </div>
          <div style={{ border: "1px solid var(--color-border)", borderRadius: "var(--radius-sm)", overflow: "hidden" }}>
            <SiteHeader variant="c" forceStatic />
          </div>
        </div>
      </section>

      <section className="container stack-6">
        <h2 className="type-section-heading">10. Footer Variant C (Media/Editorial Minimal)</h2>
        <div style={{ border: "1px solid var(--color-border)", borderRadius: "var(--radius-sm)", overflow: "hidden" }}>
          <SiteFooter variant="c" />
        </div>
      </section>
    </div>
  );
}
