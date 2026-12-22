import React from "react";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { Service } from "@/types/content";
import { MediaFrame } from "@/components/ui/MediaFrame";

export function ServiceCard({ service, index }: { service: Service; index?: number }) {
  return (
    <article className="surface-card media-hover" style={{ overflow: "hidden", display: "flex", flexDirection: "column" }}>
      <Link href={`/services/${service.slug}`} style={{ display: "flex", flexDirection: "column", height: "100%" }}>
        <MediaFrame media={service.coverImage} aspectRatio="16 / 10" />
        <div className="stack-4" style={{ padding: "var(--space-6)", flex: 1, justifyContent: "space-between" }}>
          <div className="stack-3">
            {typeof index === "number" && (
              <span className="type-metadata" style={{ color: "var(--color-accent)" }}>
                {String(index + 1).padStart(2, "0")}
              </span>
            )}
            <h3 className="type-card-heading">{service.name}</h3>
            <p className="type-body-small">{service.summary}</p>
          </div>
          <span className="editorial-link" style={{ width: "fit-content" }}>
            <span>Explore capability</span>
            <ArrowUpRight size={14} aria-hidden="true" />
          </span>
        </div>
      </Link>
    </article>
  );
}
