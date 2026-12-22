import React from "react";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { TeamMember } from "@/types/content";
import { MediaFrame } from "@/components/ui/MediaFrame";

export function TeamCard({ member }: { member: TeamMember }) {
  return (
    <article className="project-card media-hover team-card-unified">
      <Link href={`/team/${member.slug}`} className="stack-4" style={{ display: "flex", flexDirection: "column" }}>
        <MediaFrame media={member.portrait} aspectRatio="4 / 5" />
        <div className="project-card-meta">
          <div className="stack-2" style={{ gap: "0.2rem" }}>
            <h3 className="type-card-heading">{member.name}</h3>
            <p className="type-body-small">{member.role}</p>
          </div>
          <ArrowUpRight size={16} aria-hidden="true" style={{ color: "var(--color-accent)", flexShrink: 0 }} />
        </div>
        <span className="type-metadata">{member.location}</span>
      </Link>
    </article>
  );
}
