"use client";

import Link from "next/link";
import React from "react";

export type NavLinkVariant = "nav" | "brand" | "sidebar" | "button-secondary";

export interface NavLinkProps {
  href: string;
  children: React.ReactNode;
  variant?: NavLinkVariant;
  active?: boolean;
  ariaLabel?: string;
}

const VARIANT_CLASSES: Record<NavLinkVariant, string> = {
  nav: "text-sm font-medium text-text-secondary hover:text-text-primary transition-colors",
  brand: "text-lg font-bold tracking-tight text-text-primary hover:text-brand transition-colors",
  sidebar:
    "flex items-center gap-2 rounded-lg px-3 py-2 text-sm font-medium text-text-secondary hover:bg-surface-elevated hover:text-text-primary transition-colors",
  "button-secondary":
    "inline-flex items-center justify-center rounded-lg border border-border-subtle bg-surface px-3 py-1.5 text-sm font-medium text-text-primary hover:bg-surface-elevated transition-colors",
};

export function NavLink({
  href,
  children,
  variant = "nav",
  active = false,
  ariaLabel,
}: NavLinkProps) {
  const activeClass = active ? "text-brand font-semibold bg-surface-elevated" : "";

  return (
    <Link
      href={href}
      aria-label={ariaLabel}
      aria-current={active ? "page" : undefined}
      className={`${VARIANT_CLASSES[variant]} ${activeClass}`.trim()}
    >
      {children}
    </Link>
  );
}
