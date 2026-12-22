import React from "react";
import Link from "next/link";
import type { Metadata } from "next";
import { ArrowUpRight } from "lucide-react";
import { Tag } from "@/components/ui/Tag";

export const metadata: Metadata = {
  title: "Layout Explorer",
  description: "Browse all implemented homepage, portfolio, journal, company, utility, and design-system routes.",
};

const GROUPS = [
  {
    title: "Homepage Variants",
    items: [
      { label: "Home 01: Selected Work", href: "/", desc: "Hero frame, featured commissions, services, process, team, testimonials, journal, and inquiry." },
      { label: "Home 02: Editorial Studio", href: "/home/02", desc: "Typographic intro with alternating large case stories and practice index." },
      { label: "Home 03: Motion Reel", href: "/home/03", desc: "Full-width looping ambient preview reel, category jump bar, and BTS gallery." },
    ],
  },
  {
    title: "Portfolio & Case Studies",
    items: [
      { label: "Portfolio 01: Showcase", href: "/work", desc: "Lead feature frame paired with asymmetric two-column archive and URL filters." },
      { label: "Portfolio 02: Index Grid", href: "/work/grid", desc: "Uniform 3-column grid adding year-level filtering." },
      { label: "Portfolio 03: Editorial Stories", href: "/work/editorial", desc: "Alternating wide stills and summaries linking to full studies." },
      { label: "Case Study: Meridian Drift", href: "/work/meridian-drift", desc: "Dynamic detail route with preview reel, credits, deliverables, and next/prev." },
    ],
  },
  {
    title: "Journal & Archives",
    items: [
      { label: "Journal 01: Lead Feature", href: "/journal", desc: "Hero essay card, category links, search, and pagination." },
      { label: "Journal 02: Magazine", href: "/journal/grid", desc: "Full-width top essay over balanced editorial pairs." },
      { label: "Journal 03: Archive", href: "/journal/editorial", desc: "Chronological scan table with category tags and search." },
      { label: "Category: Cinematography", href: "/journal/category/cinematography", desc: "Dynamic category archive route." },
    ],
  },
  {
    title: "Company, Utility & System",
    items: [
      { label: "About Studio", href: "/about", desc: "Origin story, leadership, office carousel, BTS gallery, and FAQ." },
      { label: "Team Directory", href: "/team", desc: "Four leadership profiles with dedicated detail pages." },
      { label: "Services Directory", href: "/services", desc: "Five capabilities with workflow steps and FAQs." },
      { label: "Careers", href: "/careers", desc: "Labeled demonstration openings and application validator." },
      { label: "Contact", href: "/contact", desc: "Full reusable project inquiry form and studio locations." },
      { label: "Style Guide", href: "/style-guide", desc: "Live design tokens, components, header/footer variants, and banners." },
      { label: "Coming Soon", href: "/coming-soon", desc: "Minimal launch screen with development-mode newsletter." },
      { label: "Protected Preview", href: "/protected", desc: "Clearly labeled non-authenticating password screen UI example." },
      { label: "Licenses", href: "/licenses", desc: "Verified Unsplash, font, icon, and library attribution." },
      { label: "Changelog", href: "/changelog", desc: "Structured release history." },
    ],
  },
];

export default function LayoutsPage() {
  return (
    <section className="section">
      <div className="container stack-16">
        <div className="stack-4" style={{ maxWidth: "48rem" }}>
          <p className="type-eyebrow">Route &amp; Variant Explorer</p>
          <h1 className="type-display-xl">
            Every view, <span className="muted-phrase">ready to inspect.</span>
          </h1>
          <p className="type-body-large measure">
            Navigate all homepage, portfolio, journal, company, utility, and design-system pages created for the independent Slatehouse architecture.
          </p>
        </div>

        {GROUPS.map((group) => (
          <div key={group.title} className="stack-6">
            <div className="row-wrap" style={{ justifyContent: "space-between", paddingBottom: "var(--space-3)", borderBottom: "1px solid var(--color-border)" }}>
              <h2 className="type-section-heading">{group.title}</h2>
              <Tag>{group.items.length} routes</Tag>
            </div>
            <div className="cards-3">
              {group.items.map((item) => (
                <Link key={item.href} href={item.href} className="surface-card stack-4" style={{ padding: "var(--space-6)", justifyContent: "space-between" }}>
                  <div className="stack-2">
                    <h3 className="type-card-heading">{item.label}</h3>
                    <p className="type-body-small">{item.desc}</p>
                  </div>
                  <span className="editorial-link" style={{ width: "fit-content" }}>
                    <span>{item.href}</span>
                    <ArrowUpRight size={14} aria-hidden="true" />
                  </span>
                </Link>
              ))}
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
