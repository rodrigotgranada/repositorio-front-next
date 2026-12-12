import React from "react";

export type TextTag = "p" | "span" | "label";
export type TextTone = "primary" | "secondary" | "error" | "success" | "warning";
export type TextSize = "xs" | "sm" | "md" | "lg";
export type TextWeight = "normal" | "medium" | "semibold";

export interface TextProps {
  children: React.ReactNode;
  as?: TextTag;
  tone?: TextTone;
  size?: TextSize;
  weight?: TextWeight;
  preserveLineBreaks?: boolean;
  htmlFor?: string;
}

const TONE_CLASSES: Record<TextTone, string> = {
  primary: "text-text-primary",
  secondary: "text-text-secondary",
  error: "text-danger",
  success: "text-ok",
  warning: "text-warn",
};

const SIZE_CLASSES: Record<TextSize, string> = {
  xs: "text-xs",
  sm: "text-sm",
  md: "text-base",
  lg: "text-lg",
};

const WEIGHT_CLASSES: Record<TextWeight, string> = {
  normal: "font-normal",
  medium: "font-medium",
  semibold: "font-semibold",
};

export function Text({
  children,
  as = "p",
  tone = "primary",
  size = "md",
  weight = "normal",
  preserveLineBreaks = false,
  htmlFor,
}: TextProps) {
  const Tag = as;
  const breakClass = preserveLineBreaks ? "whitespace-pre-line" : "";
  const classes = `${TONE_CLASSES[tone]} ${SIZE_CLASSES[size]} ${WEIGHT_CLASSES[weight]} ${breakClass}`.trim();

  if (Tag === "label") {
    return (
      <label htmlFor={htmlFor} className={classes}>
        {children}
      </label>
    );
  }
  return <Tag className={classes}>{children}</Tag>;
}
