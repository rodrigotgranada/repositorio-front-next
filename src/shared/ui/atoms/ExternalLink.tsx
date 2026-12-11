import React from "react";
import { isValidSafeUrl } from "@/shared/utils/sanitize";

export type ExternalLinkVariant = "primary" | "secondary" | "ghost" | "inline";
export type ExternalLinkSize = "sm" | "md" | "lg";

export interface ExternalLinkProps {
  href: string | null | undefined;
  children?: React.ReactNode;
  variant?: ExternalLinkVariant;
  size?: ExternalLinkSize;
  fullWidth?: boolean;
  iconOnly?: boolean;
  download?: boolean | string;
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
    "bg-transparent text-text-secondary hover:text-text-primary hover:bg-surface-elevated border border-transparent",
  inline:
    "text-brand hover:text-brand-hover underline underline-offset-4 border border-transparent p-0",
};

const SIZE_CLASSES: Record<ExternalLinkSize, string> = {
  sm: "min-h-9 px-3 py-1.5 text-sm rounded-md gap-1.5",
  md: "min-h-11 px-4 py-2 text-sm rounded-lg gap-2",
  lg: "min-h-12 px-5 py-2.5 text-base rounded-lg gap-2",
};

const ICON_ONLY_SIZE_CLASSES: Record<ExternalLinkSize, string> = {
  sm: "h-9 w-9 p-0 rounded-md",
  md: "h-11 w-11 p-0 rounded-lg",
  lg: "h-12 w-12 p-0 rounded-lg",
};

function resolveExternalLinkClassName(
  variant: ExternalLinkVariant,
  size: ExternalLinkSize,
  iconOnly: boolean,
  fullWidth: boolean
): string {
  const base =
    "inline-flex shrink-0 items-center justify-center font-medium transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand";
  let sizeClass = SIZE_CLASSES[size];
  if (variant === "inline") {
    sizeClass = "text-sm gap-1";
  } else if (iconOnly) {
    sizeClass = ICON_ONLY_SIZE_CLASSES[size];
  }
  const widthClass = fullWidth ? "w-full" : "";
  return `${base} ${VARIANT_CLASSES[variant]} ${sizeClass} ${widthClass}`;
}

export function ExternalLink({
  href,
  children,
  variant = "secondary",
  size = "md",
  fullWidth = false,
  iconOnly = false,
  download = false,
  leftIcon,
  rightIcon,
  ariaLabel,
}: ExternalLinkProps) {
  if (!isValidSafeUrl(href)) {
    return null;
  }

  return (
    <a
      href={href!}
      target="_blank"
      rel="noopener noreferrer"
      download={download}
      aria-label={ariaLabel}
      className={resolveExternalLinkClassName(variant, size, iconOnly, fullWidth)}
    >
      {leftIcon}
      {children ? <span>{children}</span> : null}
      {rightIcon}
    </a>
  );
}
