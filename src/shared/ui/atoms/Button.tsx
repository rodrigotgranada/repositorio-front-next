"use client";

import React from "react";
import { Spinner } from "./Spinner";

export type ButtonVariant = "primary" | "secondary" | "danger" | "danger-ghost" | "ghost";
export type ButtonSize = "sm" | "md" | "lg";

export interface ButtonProps {
  children?: React.ReactNode;
  variant?: ButtonVariant;
  size?: ButtonSize;
  type?: "button" | "submit" | "reset";
  isLoading?: boolean;
  disabled?: boolean;
  fullWidth?: boolean;
  iconOnly?: boolean;
  leftIcon?: React.ReactNode;
  ariaLabel?: string;
  onClick?: () => void;
}

const VARIANT_CLASSES: Record<ButtonVariant, string> = {
  primary:
    "bg-brand text-white hover:bg-brand-hover border border-transparent shadow-sm",
  secondary:
    "bg-surface text-text-primary border border-border-subtle hover:bg-surface-elevated",
  danger:
    "bg-danger text-white hover:opacity-90 border border-transparent shadow-sm",
  "danger-ghost":
    "bg-transparent text-text-secondary hover:bg-danger/10 hover:text-danger border border-transparent",
  ghost:
    "bg-transparent text-text-primary hover:bg-surface-elevated border border-transparent",
};

const SIZE_CLASSES: Record<ButtonSize, string> = {
  sm: "min-h-9 px-3 py-1.5 text-sm rounded-md gap-1.5",
  md: "min-h-11 px-4 py-2 text-sm rounded-lg gap-2",
  lg: "min-h-12 px-5 py-2.5 text-base rounded-lg gap-2",
};

const ICON_ONLY_SIZE_CLASSES: Record<ButtonSize, string> = {
  sm: "h-9 w-9 p-0 rounded-md",
  md: "h-11 w-11 p-0 rounded-lg",
  lg: "h-12 w-12 p-0 rounded-lg",
};

const DEFAULTS = {
  variant: "primary" as ButtonVariant,
  size: "md" as ButtonSize,
  type: "button" as const,
  isLoading: false,
  disabled: false,
  fullWidth: false,
  iconOnly: false,
};

function resolveButtonClassName(variant: ButtonVariant, size: ButtonSize, iconOnly: boolean, fullWidth: boolean): string {
  const sizeClass = iconOnly ? ICON_ONLY_SIZE_CLASSES[size] : SIZE_CLASSES[size];
  const widthClass = fullWidth ? "w-full" : "";
  return `inline-flex shrink-0 cursor-pointer items-center justify-center font-medium transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand disabled:cursor-not-allowed disabled:opacity-50 ${VARIANT_CLASSES[variant]} ${sizeClass} ${widthClass}`;
}

export function Button(rawProps: ButtonProps) {
  const props = { ...DEFAULTS, ...rawProps };

  return (
    <button
      type={props.type}
      disabled={props.disabled || props.isLoading}
      aria-label={props.ariaLabel}
      aria-busy={props.isLoading}
      onClick={props.onClick}
      className={resolveButtonClassName(props.variant, props.size, props.iconOnly, props.fullWidth)}
    >
      {props.isLoading ? <Spinner size="sm" /> : props.leftIcon}
      {props.children ? <span>{props.children}</span> : null}
    </button>
  );
}
