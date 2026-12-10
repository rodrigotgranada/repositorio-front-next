import React from "react";

export type LayoutTag = "div" | "section" | "main" | "article" | "header" | "footer" | "nav" | "aside";
export type LayoutKind =
  | "stack"
  | "row"
  | "row-wrap"
  | "grid-2"
  | "grid-3"
  | "page"
  | "card"
  | "surface"
  | "center";
export type LayoutGap = "none" | "xs" | "sm" | "md" | "lg";
export type LayoutAlign = "stretch" | "start" | "center" | "end";
export type LayoutJustify = "start" | "center" | "between" | "end";
export type LayoutPadding = "none" | "sm" | "md" | "lg";

export interface LayoutContainerProps {
  children: React.ReactNode;
  as?: LayoutTag;
  layout?: LayoutKind;
  gap?: LayoutGap;
  align?: LayoutAlign;
  justify?: LayoutJustify;
  padding?: LayoutPadding;
  fullWidth?: boolean;
  ariaLabel?: string;
}

const KIND_CLASSES: Record<LayoutKind, string> = {
  stack: "flex flex-col",
  row: "flex flex-row",
  "row-wrap": "flex flex-row flex-wrap",
  "grid-2": "grid grid-cols-1 md:grid-cols-2",
  "grid-3": "grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3",
  page: "mx-auto w-full max-w-6xl px-4 sm:px-6 lg:px-8",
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
  lg: "p-8",
};

export function LayoutContainer({
  children,
  as = "div",
  layout = "stack",
  gap = "sm",
  align = "stretch",
  justify = "start",
  padding = "none",
  fullWidth = false,
  ariaLabel,
}: LayoutContainerProps) {
  const Tag = as;
  const widthClass = fullWidth ? "w-full" : "";
  const classes = [
    KIND_CLASSES[layout],
    GAP_CLASSES[gap],
    ALIGN_CLASSES[align],
    JUSTIFY_CLASSES[justify],
    PADDING_CLASSES[padding],
    widthClass,
  ]
    .filter(Boolean)
    .join(" ");

  return (
    <Tag aria-label={ariaLabel} className={classes}>
      {children}
    </Tag>
  );
}
