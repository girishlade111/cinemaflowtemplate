import React from "react";
import { cn, getInitials } from "@/lib/utils";

interface AvatarProps {
  name: string;
  src?: string;
  size?: "sm" | "md" | "lg";
  className?: string;
}

const SIZE_MAP = {
  sm: 32,
  md: 44,
  lg: 64,
} as const;

export function Avatar({ name, src, size = "md", className }: AvatarProps) {
  const px = SIZE_MAP[size];
  return (
    <span
      className={cn("avatar", `avatar-${size}`, className)}
      style={{ width: px, height: px }}
    >
      {src ? (
        <img src={src} alt={name} width={px} height={px} loading="lazy" />
      ) : (
        <span aria-hidden="true">{getInitials(name)}</span>
      )}
    </span>
  );
}
