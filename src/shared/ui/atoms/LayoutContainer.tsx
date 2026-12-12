import React from "react";

export type LayoutTag = "div" | "section" | "main" | "article" | "header" | "footer" | "nav" | "aside";
export type LayoutKind =
  | "stack"
  | "row"
  | "row-wrap"
  | "grid-2"
  | "grid-3"
  | "compact-row"
  | "inline-add"
  | "tab-tray"
  | "floating-toast"
  | "divider"
  | "page"
  | "admin-shell"
  | "card"
  | "surface"
  | "center";
export type LayoutGap = "none" | "xs" | "sm" | "md" | "lg";
export type LayoutAlign = "stretch" | "start" | "center" | "end";
export type LayoutJustify = "start" | "center" | "between" | "end";
export type LayoutPadding = "none" | "sm" | "md" | "lg";
export type LayoutVisibility = "all" | "mobile-only" | "desktop-only" | "sr-only";

export interface LayoutContainerProps {
  children: React.ReactNode;
  as?: LayoutTag;
  layout?: LayoutKind;
  gap?: LayoutGap;
  align?: LayoutAlign;
  justify?: LayoutJustify;
  padding?: LayoutPadding;
  visibility?: LayoutVisibility;
  minScreenHeight?: boolean;
  grow?: boolean;
  fullWidth?: boolean;
  ariaLabel?: string;
  ariaHidden?: boolean;
}

const KIND_CLASSES: Record<LayoutKind, string> = {
  stack: "flex flex-col",
  row: "flex flex-row",
  "row-wrap": "flex flex-row flex-wrap",
  "grid-2": "grid grid-cols-1 md:grid-cols-2",
  "grid-3": "grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3",
  "compact-row": "grid grid-cols-1 md:grid-cols-[190px_minmax(0,1fr)_auto] rounded-xl border border-border-subtle bg-surface-elevated/40",
  "inline-add": "grid grid-cols-1 sm:grid-cols-[minmax(0,1fr)_auto]",
  "tab-tray":
    "flex flex-row flex-wrap items-center rounded-xl border border-border-subtle bg-surface-elevated/60 p-1.5",
  "floating-toast":
    "fixed bottom-4 left-4 right-4 sm:left-auto sm:w-full sm:max-w-md z-[60] flex flex-col rounded-xl border border-border-subtle bg-surface shadow-xl",
  divider: "flex flex-col border-t border-border-subtle pt-5",
  page: "mx-auto w-full max-w-6xl px-4 sm:px-6 lg:px-8",
  "admin-shell": "grid grid-cols-1 lg:grid-cols-[260px_minmax(0,1fr)] items-start",
  card: "flex flex-col rounded-xl border border-border-subtle bg-surface shadow-sm",
  surface: "rounded-xl border border-border-subtle bg-surface-elevated",
  center: "flex items-center justify-center",
};

const GAP_CLASSES: Record<LayoutGap, string> = {
  none: "gap-0",
  xs: "gap-1.5",
  sm: "gap-3",
  md: "gap-5",
  lg: "gap-8",
};

const ALIGN_CLASSES: Record<LayoutAlign, string> = {
  stretch: "items-stretch",
  start: "items-start",
  center: "items-center",
  end: "items-end",
};

const JUSTIFY_CLASSES: Record<LayoutJustify, string> = {
  start: "justify-start",
  center: "justify-center",
  between: "justify-between",
  end: "justify-end",
};

const PADDING_CLASSES: Record<LayoutPadding, string> = {
  none: "p-0",
  sm: "p-3",
  md: "p-5",
  lg: "p-6 sm:p-8",
};

const VISIBILITY_CLASSES: Record<LayoutVisibility, string> = {
  all: "",
  "mobile-only": "md:hidden",
  "desktop-only": "hidden md:flex",
  "sr-only": "sr-only",
};

function buildContainerClasses(
  options: Omit<LayoutContainerProps, "children" | "as" | "ariaLabel" | "ariaHidden">
): string {
  return [
    KIND_CLASSES[options.layout ?? "stack"],
    GAP_CLASSES[options.gap ?? "sm"],
    ALIGN_CLASSES[options.align ?? "stretch"],
    JUSTIFY_CLASSES[options.justify ?? "start"],
    PADDING_CLASSES[options.padding ?? "none"],
    VISIBILITY_CLASSES[options.visibility ?? "all"],
    options.minScreenHeight ? "min-h-screen" : "",
    options.grow ? "flex-1" : "",
    options.fullWidth ? "w-full" : "",
  ]
    .filter(Boolean)
    .join(" ");
}

export function LayoutContainer({
  children,
  as = "div",
  ariaLabel,
  ariaHidden,
  ...styleProps
}: LayoutContainerProps) {
  const Tag = as;
  return (
    <Tag aria-label={ariaLabel} aria-hidden={ariaHidden} className={buildContainerClasses(styleProps)}>
      {children}
    </Tag>
  );
}
