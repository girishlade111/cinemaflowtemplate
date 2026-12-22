import React from "react";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { Project } from "@/types/content";
import { getProjectCategoryName } from "@/lib/content";
import { MediaFrame } from "@/components/ui/MediaFrame";
import { Tag } from "@/components/ui/Tag";

interface ProjectCardProps {
  project: Project;
  aspectRatio?: string;
  priority?: boolean;
}

export function ProjectCard({
  project,
  aspectRatio = "16 / 10",
  priority = false,
}: ProjectCardProps) {
  return (
    <article className="project-card media-hover">
      <Link href={`/work/${project.slug}`} className="stack-4" style={{ display: "flex", flexDirection: "column" }}>
        <MediaFrame media={project.coverImage} aspectRatio={aspectRatio} priority={priority} />
        <div className="project-card-meta">
          <div className="stack-2" style={{ gap: "0.25rem" }}>
            <h3 className="type-card-heading">{project.title}</h3>
            <p className="type-body-small">{project.clientLabel}</p>
          </div>
          <ArrowUpRight
            size={18}
            aria-hidden="true"
            style={{ color: "var(--color-accent)", flexShrink: 0 }}
          />
        </div>
        <div className="row-wrap" style={{ justifyContent: "space-between" }}>
          <div className="row-wrap" style={{ gap: "var(--space-2)" }}>
            {project.categoryIds.slice(0, 2).map((cat) => (
              <Tag key={cat}>{getProjectCategoryName(cat)}</Tag>
            ))}
          </div>
          <span className="type-metadata">
            {project.year} | {project.runtime}
          </span>
        </div>
      </Link>
    </article>
  );
}
