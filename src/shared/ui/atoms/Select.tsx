"use client";

import React from "react";

export interface SelectOption {
  value: string;
  label: string;
}

export interface SelectProps extends React.SelectHTMLAttributes<HTMLSelectElement> {
  options: SelectOption[];
  placeholder?: string;
  hasError?: boolean;
  fullWidth?: boolean;
}

export const Select = React.forwardRef<HTMLSelectElement, SelectProps>(function Select(
  { options, placeholder, hasError = false, fullWidth = true, ...rest },
  ref
) {
  const borderClass = hasError ? "border-danger focus:ring-danger" : "border-border-subtle focus:ring-brand";
  const widthClass = fullWidth ? "w-full" : "";

  return (
    <select
      ref={ref}
      aria-invalid={hasError}
      className={`rounded-lg border bg-surface px-3 py-2 text-sm text-text-primary focus:outline-none focus:ring-2 disabled:cursor-not-allowed disabled:opacity-60 ${borderClass} ${widthClass}`}
      {...rest}
    >
      {placeholder ? (
        <option value="" disabled>
          {placeholder}
        </option>
      ) : null}
      {options.map((opt) => (
        <option key={opt.value} value={opt.value}>
          {opt.label}
        </option>
      ))}
    </select>
  );
});
