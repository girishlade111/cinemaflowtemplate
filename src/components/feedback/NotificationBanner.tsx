"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import { ArrowRight, X } from "lucide-react";
import { cn } from "@/lib/utils";

export interface NotificationBannerProps {
  id: string;
  variant?: "announcement" | "update" | "campaign";
  label: string;
  message: string;
  ctaLabel?: string;
  ctaHref?: string;
  persistDismiss?: boolean;
  onDismiss?: () => void;
}

export function NotificationBanner({
  id,
  variant = "announcement",
  label,
  message,
  ctaLabel,
  ctaHref,
  persistDismiss = false,
  onDismiss,
}: NotificationBannerProps) {
  const [dismissed, setDismissed] = useState(false);

  useEffect(() => {
    if (!persistDismiss) return;
    try {
      if (window.localStorage.getItem(`slatehouse-banner-${id}`) === "dismissed") {
        setDismissed(true);
      }
    } catch {
      // Ignore storage access errors in restricted contexts.
    }
  }, [id, persistDismiss]);

  if (dismissed) return null;

  function handleDismiss() {
    setDismissed(true);
    if (persistDismiss) {
      try {
        window.localStorage.setItem(`slatehouse-banner-${id}`, "dismissed");
      } catch {
        // Ignore storage errors.
      }
    }
    onDismiss?.();
  }

  return (
    <aside
      aria-label={label}
      className={cn("notice-banner", `notice-banner-${variant}`)}
    >
      <div className="container notice-banner-inner">
        <div className="notice-banner-copy">
          <span className="notice-badge">{label}</span>
          <span>{message}</span>
          {ctaLabel && ctaHref && (
            <Link href={ctaHref} className="notice-link">
              <span>{ctaLabel}</span>
              <ArrowRight size={14} aria-hidden="true" />
            </Link>
          )}
        </div>
        <button
          type="button"
          className="notice-close"
          onClick={handleDismiss}
          aria-label={`Dismiss ${label}`}
        >
          <X size={16} aria-hidden="true" />
        </button>
      </div>
    </aside>
  );
}
