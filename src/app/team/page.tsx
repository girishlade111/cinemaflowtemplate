import React from "react";
import Link from "next/link";
import type { Metadata } from "next";
import { teamMembers } from "@/lib/content";
import { TeamCard } from "@/components/team/TeamCard";

export const metadata: Metadata = {
  title: "Team Directory",
  description: "Meet Slatehouse directors, producers, cinematographers, and finishing leads (demo profiles).",
};

export default function TeamPage() {
  return (
    <section className="section">
      <div className="container stack-12">
        <div className="row-between">
          <div className="stack-4" style={{ maxWidth: "46rem" }}>
            <p className="type-eyebrow">Team Directory (Demo Identities)</p>
            <h1 className="type-display-l">Principals &amp; craft leads</h1>
            <p className="type-body-large measure">
              Fictional demonstration profiles illustrating full bio routing, expertise metadata, and linked film credits.
            </p>
          </div>
          <Link href="/careers" className="btn btn-secondary">View demo roles</Link>
        </div>

        <div className="cards-4">
          {teamMembers.map((member) => (
            <TeamCard key={member.id} member={member} />
          ))}
        </div>
      </div>
    </section>
  );
}
