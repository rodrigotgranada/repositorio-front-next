import React from "react";
import { isValidSafeUrl } from "@/shared/utils/sanitize";

export type ExternalLinkVariant = "primary" | "secondary" | "ghost" | "inline";
export type ExternalLinkSize = "sm" | "md" | "lg";

export interface ExternalLinkProps {
  href: string | null | undefined;
  children: React.ReactNode;
  variant?: ExternalLinkVariant;
  size?: ExternalLinkSize;
  fullWidth?: boolean;
  download?: boolean;
  leftIcon?: React.ReactNode;
  rightIcon?: React.ReactNode;
  ariaLabel?: string;
}

const VARIANT_CLASSES: Record<ExternalLinkVariant, string> = {
  primary:
    "bg-brand text-white hover:bg-brand-hover border border-transparent shadow-sm",
  secondary:
    "bg-surface text-text-primary border border-border-subtle hover:bg-surface-elevated",
  ghost:
    "bg-transparent text-text-primary hover:bg-surface-elevated border border-transparent",
  inline:
    "text-brand hover:text-brand-hover underline underline-offset-4 border border-transparent p-0",
};

const SIZE_CLASSES: Record<ExternalLinkSize, string> = {
  sm: "min-h-9 px-3 py-1.5 text-sm rounded-md gap-1.5",
  md: "min-h-11 px-4 py-2 text-sm rounded-lg gap-2",
  lg: "min-h-12 px-5 py-2.5 text-base rounded-lg gap-2",
};

export function ExternalLink({
  href,
  children,
  variant = "secondary",
  size = "md",
  fullWidth = false,
  download = false,
  leftIcon,
  rightIcon,
  ariaLabel,
}: ExternalLinkProps) {
  if (!isValidSafeUrl(href)) {
    return null;
  }

  const sizeClass = variant === "inline" ? "text-sm gap-1" : SIZE_CLASSES[size];
  const widthClass = fullWidth ? "w-full" : "";

  return (
    <a
      href={href!}
      target="_blank"
      rel="noopener noreferrer"
      download={download}
      aria-label={ariaLabel}
      className={`inline-flex items-center justify-center font-medium transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand ${VARIANT_CLASSES[variant]} ${sizeClass} ${widthClass}`}
    >
      {leftIcon}
      <span>{children}</span>
      {rightIcon}
    </a>
  );
}
