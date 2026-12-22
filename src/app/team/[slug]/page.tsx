import React from "react";
import Link from "next/link";
import { notFound } from "next/navigation";
import type { Metadata } from "next";
import { ArrowLeft } from "lucide-react";
import { getPublishedProjects, getTeamMemberBySlug, teamMembers } from "@/lib/content";
import { MediaFrame } from "@/components/ui/MediaFrame";
import { Tag } from "@/components/ui/Tag";
import { ProjectCard } from "@/components/portfolio/ProjectCard";

export async function generateStaticParams() {
  return teamMembers.map((m) => ({ slug: m.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const member = getTeamMemberBySlug(slug);
  if (!member) return { title: "Team Member Not Found" };
  return {
    title: `${member.name} | ${member.role}`,
    description: member.shortBio,
  };
}

export default async function TeamDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const member = getTeamMemberBySlug(slug);
  if (!member) notFound();

  const selectedProjects = getPublishedProjects().filter((p) =>
    member.selectedProjectIds.includes(p.id)
  );

  return (
    <>
      <section className="section">
        <div className="container stack-10">
          <Link href="/team" className="editorial-link" style={{ width: "fit-content" }}>
            <ArrowLeft size={14} aria-hidden="true" />
            <span>Back to team directory</span>
          </Link>

          <div className="split-grid">
            <MediaFrame media={member.portrait} aspectRatio="4 / 5" priority />
            <div className="stack-6">
              <div className="stack-2">
                <p className="type-eyebrow">{member.department} | Demo Profile</p>
                <h1 className="type-display-l">{member.name}</h1>
                <p className="type-body-large" style={{ color: "var(--color-accent)" }}>{member.role}</p>
              </div>
              <div className="stack-4">
                {member.bio.map((para, i) => (
                  <p key={i} className="type-body">{para}</p>
                ))}
              </div>
              <div className="stack-3">
                <p className="type-metadata">Expertise</p>
                <div className="row-wrap" style={{ gap: "var(--space-2)" }}>
                  {member.expertise.map((skill) => (
                    <Tag key={skill}>{skill}</Tag>
                  ))}
                </div>
              </div>
              <div className="row-wrap" style={{ gap: "var(--space-4)", paddingTop: "var(--space-4)", borderTop: "1px solid var(--color-border)" }}>
                <a href={`mailto:${member.email}`} className="btn btn-primary">
                  Contact {member.name.split(" ")[0]}
                </a>
                {member.socials.map((s) => (
                  <a key={s.label} href={s.href} target="_blank" rel="noopener noreferrer" className="editorial-link">
                    {s.label}
                  </a>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {selectedProjects.length > 0 && (
        <section className="section section-subtle">
          <div className="container stack-10">
            <h2 className="type-display-m">Selected credits</h2>
            <div className="cards-3">
              {selectedProjects.map((project) => (
                <ProjectCard key={project.id} project={project} />
              ))}
            </div>
          </div>
        </section>
      )}
    </>
  );
}
