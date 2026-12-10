"use client";

import React from "react";

export interface InputProps extends React.InputHTMLAttributes<HTMLInputElement> {
  hasError?: boolean;
  fullWidth?: boolean;
}

export const Input = React.forwardRef<HTMLInputElement, InputProps>(function Input(
  { hasError = false, fullWidth = true, ...rest },
  ref
) {
  const borderClass = hasError ? "border-danger focus:ring-danger" : "border-border-subtle focus:ring-brand";
  const widthClass = fullWidth ? "w-full" : "";

  return (
    <input
      ref={ref}
      aria-invalid={hasError}
      className={`rounded-lg border bg-surface px-3 py-2 text-sm text-text-primary placeholder:text-text-secondary/70 focus:outline-none focus:ring-2 disabled:cursor-not-allowed disabled:opacity-60 ${borderClass} ${widthClass}`}
      {...rest}
    />
  );
});
