"use client";

import React from "react";

export interface InputProps extends Omit<React.InputHTMLAttributes<HTMLInputElement>, "prefix"> {
  hasError?: boolean;
  fullWidth?: boolean;
  prefix?: string;
}

const BASE_INPUT_CLASS =
  "rounded-lg border bg-surface px-3 py-2 text-sm text-text-primary placeholder:text-text-secondary/70 focus:outline-none focus:ring-2 disabled:cursor-not-allowed disabled:opacity-60";

export const Input = React.forwardRef<HTMLInputElement, InputProps>(function Input(
  { hasError = false, fullWidth = true, prefix, ...rest },
  ref
) {
  const borderClass = hasError ? "border-danger focus:ring-danger" : "border-border-subtle focus:ring-brand";
  const groupBorderClass = hasError
    ? "border-danger focus-within:ring-danger"
    : "border-border-subtle focus-within:ring-brand";
  const widthClass = fullWidth ? "w-full" : "";

  if (prefix) {
    return (
      <div
        className={`flex items-stretch overflow-hidden rounded-lg border bg-surface transition-colors focus-within:ring-2 ${groupBorderClass} ${widthClass}`}
      >
        <span
          title={prefix}
          className="flex max-w-[55%] shrink-0 select-none items-center truncate border-r border-border-subtle bg-surface-elevated px-2.5 py-2 font-mono text-xs text-text-secondary sm:px-3"
        >
          {prefix}
        </span>
        <input
          ref={ref}
          aria-invalid={hasError}
          className="min-w-0 flex-1 bg-transparent px-3 py-2 text-sm text-text-primary placeholder:text-text-secondary/70 focus:outline-none disabled:cursor-not-allowed disabled:opacity-60"
          {...rest}
        />
      </div>
    );
  }

  return (
    <input
      ref={ref}
      aria-invalid={hasError}
      className={`${BASE_INPUT_CLASS} ${borderClass} ${widthClass}`}
      {...rest}
    />
  );
});
