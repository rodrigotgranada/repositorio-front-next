"use client";

import React from "react";

export interface TextareaProps extends React.TextareaHTMLAttributes<HTMLTextAreaElement> {
  hasError?: boolean;
  fullWidth?: boolean;
}

export const Textarea = React.forwardRef<HTMLTextAreaElement, TextareaProps>(function Textarea(
  { hasError = false, fullWidth = true, rows = 4, ...rest },
  ref
) {
  const borderClass = hasError ? "border-danger focus:ring-danger" : "border-border-subtle focus:ring-brand";
  const widthClass = fullWidth ? "w-full" : "";

  return (
    <textarea
      ref={ref}
      rows={rows}
      aria-invalid={hasError}
      className={`rounded-lg border bg-surface px-3 py-2 text-sm text-text-primary placeholder:text-text-secondary/70 focus:outline-none focus:ring-2 disabled:cursor-not-allowed disabled:opacity-60 ${borderClass} ${widthClass}`}
      {...rest}
    />
  );
});
