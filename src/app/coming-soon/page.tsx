import React from "react";
import Link from "next/link";
import type { Metadata } from "next";
import { siteConfig } from "@/config/site";
import { NewsletterForm } from "@/components/forms/NewsletterForm";

export const metadata: Metadata = {
  title: "Coming Soon",
  description: "Upcoming Slatehouse screening room release placeholder.",
};

export default function ComingSoonPage() {
  return (
    <section
      className="film-grain"
      style={{
        position: "relative",
        minHeight: "78vh",
        display: "flex",
        alignItems: "center",
        overflow: "hidden",
      }}
    >
      <img
        src="/assets/optimized/hero-editorial-frame.webp"
        alt=""
        aria-hidden="true"
        style={{
          position: "absolute",
          inset: 0,
          width: "100%",
          height: "100%",
          objectFit: "cover",
          opacity: 0.22,
        }}
      />
      <div className="container-narrow stack-8" style={{ position: "relative", zIndex: 2, paddingBlock: "var(--space-16)" }}>
        <p className="type-eyebrow">Upcoming Screening Room</p>
        <h1 className="type-display-xl">
          New archive edition <span className="muted-phrase">in preparation.</span>
        </h1>
        <p className="type-body-large measure">
          We are preparing a curated private screening collection. Leave an email below to test the local development-mode dispatch signup.
        </p>
        <div className="surface-card" style={{ padding: "var(--space-6)", maxWidth: "34rem" }}>
          <NewsletterForm compact />
        </div>
        <div className="row-wrap" style={{ gap: "var(--space-5)" }}>
          <Link href="/" className="editorial-link">Return home</Link>
          <a href={`mailto:${siteConfig.contactEmail}`} className="editorial-link">{siteConfig.contactEmail}</a>
        </div>
      </div>
    </section>
  );
}
