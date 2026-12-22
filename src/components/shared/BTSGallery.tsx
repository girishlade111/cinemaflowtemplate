import React from "react";
import { GalleryFrame } from "@/types/content";
import { MediaFrame } from "@/components/ui/MediaFrame";

export function BTSGallery({ frames }: { frames: GalleryFrame[] }) {
  return (
    <div
      className="scroll-strip"
      role="region"
      tabIndex={0}
      aria-label="Behind-the-scenes studio gallery"
    >
      {frames.map((frame) => (
        <article key={frame.id} className="scroll-strip-item stack-3">
          <MediaFrame media={frame.image} aspectRatio="16 / 10" />
          <div className="row-between" style={{ alignItems: "flex-start", gap: "var(--space-2)" }}>
            <p className="type-body-small" style={{ color: "var(--color-text-primary)" }}>
              {frame.caption}
            </p>
            <span className="type-metadata" style={{ flexShrink: 0 }}>
              {frame.location}
            </span>
          </div>
        </article>
      ))}
    </div>
  );
}
