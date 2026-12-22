import React from "react";
import { MediaAssetRef } from "@/types/content";
import { cn } from "@/lib/utils";

interface MediaFrameProps {
  media: MediaAssetRef;
  aspectRatio?: string;
  priority?: boolean;
  showCaption?: boolean;
  className?: string;
  sizes?: string;
}

export function MediaFrame({
  media,
  aspectRatio,
  priority = false,
  showCaption = false,
  className,
}: MediaFrameProps) {
  const ratio = aspectRatio ?? media.aspectRatio ?? "16 / 9";
  return (
    <figure className={cn("media-figure", className)}>
      <div className="media-frame" style={{ aspectRatio: ratio }}>
        <img
          src={media.src}
          alt={media.alt}
          width={media.width}
          height={media.height}
          loading={priority ? "eager" : "lazy"}
          fetchPriority={priority ? "high" : "auto"}
          decoding={priority ? "sync" : "async"}
          style={{
            objectPosition: media.focalPoint ?? "50% 50%",
          }}
        />
      </div>
      {showCaption && (media.caption || media.credit) && (
        <figcaption className="media-caption">
          {media.caption && <span>{media.caption}</span>}
          {media.credit && <span className="muted-phrase">{media.credit}</span>}
        </figcaption>
      )}
    </figure>
  );
}
