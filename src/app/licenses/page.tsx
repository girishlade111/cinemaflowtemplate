import React from "react";
import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Asset Licenses & Attribution",
  description: "Licensing documentation for photography, typography, icons, and runtime packages.",
};

export default function LicensesPage() {
  return (
    <section className="section">
      <div className="container-narrow stack-10">
        <div className="stack-4">
          <p className="type-eyebrow">Licenses &amp; Ownership</p>
          <h1 className="type-display-l">Authorized asset inventory</h1>
          <p className="type-body-large">
            All imagery, typography, icons, and software dependencies in Slatehouse are independently sourced. Zero proprietary Cinemaflow template code, logos, screenshots, or images are bundled.
          </p>
        </div>

        <div className="surface-card stack-4" style={{ padding: "var(--space-6)" }}>
          <h2 className="type-card-heading">Photography (24 Local Assets)</h2>
          <p className="type-body-small">
            Downloaded from free Unsplash listings under the Unsplash License (commercial and non-commercial use permitted, no Unsplash+ paid media used). Optimized locally to WebP via Sharp and cataloged with SHA-256 checksums inside <code>research/manifests/assets.json</code>.
          </p>
          <a href="https://unsplash.com/license" target="_blank" rel="noopener noreferrer" className="editorial-link" style={{ width: "fit-content" }}>
            Unsplash License reference
          </a>
        </div>

        <div className="surface-card stack-4" style={{ padding: "var(--space-6)" }}>
          <h2 className="type-card-heading">Motion Reel Preview Video</h2>
          <p className="type-body-small">
            Generated locally via FFmpeg from four authorized Unsplash cinema stills with gentle zoompan and crossfade transitions. Captioned via WebVTT. Labeled transparently as a preview reel assembled from stills rather than client footage.
          </p>
        </div>

        <div className="surface-card stack-4" style={{ padding: "var(--space-6)" }}>
          <h2 className="type-card-heading">Typography &amp; Icons</h2>
          <ul className="stack-2" style={{ paddingLeft: "1.2rem", color: "var(--color-text-secondary)", fontSize: "var(--text-body-small)" }}>
            <li>Space Grotesk (Google Fonts, SIL Open Font License 1.1)</li>
            <li>Manrope (Google Fonts, SIL Open Font License 1.1)</li>
            <li>Lucide React icons (ISC License)</li>
            <li>GSAP core and ScrollTrigger (standard free license terms apply; check greensock.com/standard-license for commercial SaaS resales)</li>
          </ul>
        </div>

        <Link href="/style-guide" className="editorial-link" style={{ width: "fit-content" }}>
          Inspect design system
        </Link>
      </div>
    </section>
  );
}
