import React from "react";
import { PartnerItem } from "@/types/content";

export function ClientStrip({
  partners,
  label = "Selected demonstration collaborators",
}: {
  partners: PartnerItem[];
  label?: string;
}) {
  return (
    <section className="section-bordered-top" style={{ paddingBlock: "var(--space-10)" }} aria-label={label}>
      <div className="container stack-6">
        <p className="type-metadata">{label}</p>
        <div
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(auto-fit, minmax(150px, 1fr))",
            gap: "var(--space-6)",
            alignItems: "center",
          }}
        >
          {partners.map((partner) => (
            <div key={partner.id} className="stack-2" style={{ gap: "0.15rem" }}>
              <span
                style={{
                  fontFamily: "var(--font-display)",
                  fontSize: "1.125rem",
                  fontWeight: 500,
                  color: "var(--color-text-secondary)",
                  letterSpacing: "-0.01em",
                }}
              >
                {partner.name}
              </span>
              <span className="type-metadata">{partner.sector}</span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
