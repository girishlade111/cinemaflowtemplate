"use client";

import React, { useEffect, useRef } from "react";
import { X } from "lucide-react";

interface ShowreelModalProps {
  open: boolean;
  onClose: () => void;
  title: string;
  description: string;
  posterSrc: string;
  mp4Src: string;
  webmSrc?: string;
  captionsVtt?: string;
  returnFocusRef?: React.RefObject<HTMLElement | null>;
}

export function ShowreelModal({
  open,
  onClose,
  title,
  description,
  posterSrc,
  mp4Src,
  webmSrc,
  captionsVtt,
  returnFocusRef,
}: ShowreelModalProps) {
  const videoRef = useRef<HTMLVideoElement>(null);
  const closeBtnRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    if (!open) return;

    const prevOverflow = document.body.style.overflow;
    const videoEl = videoRef.current;
    const returnEl = returnFocusRef?.current;
    document.body.style.overflow = "hidden";
    closeBtnRef.current?.focus();

    function handleKey(event: KeyboardEvent) {
      if (event.key === "Escape") {
        event.preventDefault();
        onClose();
      }
    }

    document.addEventListener("keydown", handleKey);
    return () => {
      document.removeEventListener("keydown", handleKey);
      document.body.style.overflow = prevOverflow;
      if (videoEl) {
        videoEl.pause();
      }
      returnEl?.focus();
    };
  }, [open, onClose, returnFocusRef]);

  if (!open) return null;

  return (
    <div
      className="modal-backdrop"
      role="dialog"
      aria-modal="true"
      aria-labelledby="showreel-modal-title"
      aria-describedby="showreel-modal-desc"
      onMouseDown={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <div className="modal-panel">
        <div className="modal-header">
          <div className="stack-2" style={{ gap: "0.25rem" }}>
            <h2 id="showreel-modal-title" className="type-card-heading">
              {title}
            </h2>
            <p id="showreel-modal-desc" className="type-body-small">
              {description}
            </p>
          </div>
          <button
            ref={closeBtnRef}
            type="button"
            className="btn btn-icon"
            onClick={onClose}
            aria-label="Close showreel player"
          >
            <X size={18} aria-hidden="true" />
          </button>
        </div>
        <div className="modal-video-wrap">
          <video
            ref={videoRef}
            controls
            playsInline
            preload="metadata"
            poster={posterSrc}
            style={{ width: "100%", height: "100%", objectFit: "cover" }}
          >
            {webmSrc && <source src={webmSrc} type="video/webm" />}
            <source src={mp4Src} type="video/mp4" />
            {captionsVtt && (
              <track
                kind="captions"
                src={captionsVtt}
                srcLang="en"
                label="English captions"
                default
              />
            )}
            Your browser does not support embedded video playback.
          </video>
        </div>
      </div>
    </div>
  );
}
