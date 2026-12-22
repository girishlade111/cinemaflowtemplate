import React from "react";
import type { Metadata } from "next";
import { changelogEntries } from "@/lib/content";
import { formatDate } from "@/lib/utils";
import { Tag } from "@/components/ui/Tag";

export const metadata: Metadata = {
  title: "Changelog",
  description: "Build history for the independent Slatehouse website.",
};

export default function ChangelogPage() {
  return (
    <section className="section">
      <div className="container-narrow stack-10">
        <div className="stack-4">
          <p className="type-eyebrow">Changelog</p>
          <h1 className="type-display-l">Release notes</h1>
        </div>
        <div className="stack-8">
          {changelogEntries.map((entry) => (
            <article key={entry.version} className="surface-card stack-4" style={{ padding: "var(--space-6)" }}>
              <div className="row-wrap" style={{ justifyContent: "space-between" }}>
                <div className="row-wrap" style={{ gap: "var(--space-3)" }}>
                  <Tag variant="accent">v{entry.version}</Tag>
                  <h2 className="type-card-heading">{entry.summary}</h2>
                </div>
                <span className="type-metadata">{formatDate(entry.date)}</span>
              </div>
              <ul className="stack-2" style={{ paddingLeft: "1.2rem", color: "var(--color-text-secondary)", fontSize: "var(--text-body-small)" }}>
                {entry.notes.map((n) => (
                  <li key={n}>{n}</li>
                ))}
              </ul>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
