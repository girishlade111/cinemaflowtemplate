"use client";

import React, { useRef, useState } from "react";
import { Play } from "lucide-react";
import { ShowreelModal } from "@/components/feedback/ShowreelModal";
import { Button } from "@/components/ui/Button";

interface ShowreelTriggerProps {
  label?: string;
  variant?: "primary" | "secondary" | "ghost";
  size?: "sm" | "md" | "lg";
}

export function ShowreelTrigger({
  label = "Play motion reel",
  variant = "secondary",
  size = "lg",
}: ShowreelTriggerProps) {
  const [open, setOpen] = useState(false);
  const triggerRef = useRef<HTMLButtonElement>(null);

  return (
    <>
      <span ref={triggerRef as React.RefObject<HTMLSpanElement>}>
        <Button variant={variant} size={size} onClick={() => setOpen(true)}>
          <Play size={16} aria-hidden="true" fill="currentColor" />
          <span>{label}</span>
        </Button>
      </span>
      <ShowreelModal
        open={open}
        onClose={() => setOpen(false)}
        title="Slatehouse Studio Motion Reel (Preview)"
        description="Local motion preview assembled via FFmpeg from authorized Unsplash cinema stills."
        posterSrc="/assets/optimized/hero-studio-set.webp"
        mp4Src="/assets/videos/slatehouse-reel.mp4"
        webmSrc="/assets/videos/slatehouse-reel.webm"
        captionsVtt="/assets/videos/slatehouse-reel.vtt"
        returnFocusRef={triggerRef}
      />
    </>
  );
}
