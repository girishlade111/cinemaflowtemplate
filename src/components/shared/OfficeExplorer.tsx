"use client";

import React, { useState } from "react";
import { ArrowLeft, ArrowRight, Mail, MapPin, Phone } from "lucide-react";
import { OfficeLocation } from "@/types/content";
import { MediaFrame } from "@/components/ui/MediaFrame";

interface OfficeExplorerProps {
  offices: OfficeLocation[];
}

export function OfficeExplorer({ offices }: OfficeExplorerProps) {
  const [activeIndex, setActiveIndex] = useState(0);
  const current = offices[activeIndex] ?? offices[0];

  if (!current) return null;

  function prev() {
    setActiveIndex((i) => (i - 1 + offices.length) % offices.length);
  }

  function next() {
    setActiveIndex((i) => (i + 1) % offices.length);
  }

  function handleKeyDown(event: React.KeyboardEvent<HTMLDivElement>) {
    if (event.key === "ArrowLeft") {
      event.preventDefault();
      prev();
    } else if (event.key === "ArrowRight") {
      event.preventDefault();
      next();
    }
  }

  return (
    <div
      className="office-explorer"
      role="region"
      aria-roledescription="carousel"
      aria-label="Studio office locations"
      onKeyDown={handleKeyDown}
    >
      <div className="office-tabs" role="tablist" aria-label="Select studio city">
        {offices.map((office, idx) => {
          const selected = idx === activeIndex;
          return (
            <button
              key={office.id}
              type="button"
              role="tab"
              aria-selected={selected}
              aria-controls={`office-panel-${office.id}`}
              id={`office-tab-${office.id}`}
              className={`office-tab${selected ? " is-selected" : ""}`}
              onClick={() => setActiveIndex(idx)}
            >
              <span>{office.city}</span>
              <span className="type-metadata">{office.country}</span>
            </button>
          );
        })}
      </div>

      <div
        id={`office-panel-${current.id}`}
        role="tabpanel"
        aria-labelledby={`office-tab-${current.id}`}
        className="office-panel"
      >
        <div className="office-media">
          <MediaFrame media={current.image} aspectRatio="16 / 10" />
        </div>
        <div className="office-details stack-6">
          <div className="stack-2">
            <p className="type-eyebrow">
              {current.isDemoLocation ? "Demo Studio Location" : "Studio Location"}
            </p>
            <h3 className="type-section-heading">{current.officeName}</h3>
            <p className="type-body">{current.description}</p>
          </div>
          <dl className="office-meta">
            <div className="office-meta-row">
              <dt>
                <MapPin size={15} aria-hidden="true" />
                <span>Address</span>
              </dt>
              <dd>{current.physicalAddress}</dd>
            </div>
            <div className="office-meta-row">
              <dt>
                <Mail size={15} aria-hidden="true" />
                <span>Email</span>
              </dt>
              <dd>
                <a href={`mailto:${current.email}`} className="editorial-link">
                  {current.email}
                </a>
              </dd>
            </div>
            <div className="office-meta-row">
              <dt>
                <Phone size={15} aria-hidden="true" />
                <span>Phone</span>
              </dt>
              <dd>{current.phone}</dd>
            </div>
          </dl>
          <div className="row-wrap" style={{ justifyContent: "space-between", paddingTop: "var(--space-2)" }}>
            <span className="type-metadata">
              {String(activeIndex + 1).padStart(2, "0")} /{" "}
              {String(offices.length).padStart(2, "0")} | {current.openingHours}
            </span>
            <div className="row-wrap" style={{ gap: "var(--space-2)" }}>
              <button
                type="button"
                className="btn btn-icon"
                onClick={prev}
                aria-label="Previous studio location"
              >
                <ArrowLeft size={16} aria-hidden="true" />
              </button>
              <button
                type="button"
                className="btn btn-icon"
                onClick={next}
                aria-label="Next studio location"
              >
                <ArrowRight size={16} aria-hidden="true" />
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
