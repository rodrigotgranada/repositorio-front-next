"use client";

import React from "react";
import { X } from "lucide-react";

export interface ChipProps {
  label: string;
  onRemove?: () => void;
  removeAriaLabel?: string;
}

export function Chip({
  label,
  onRemove,
  removeAriaLabel = `Remover ${label}`,
}: ChipProps) {
  return (
    <span className="inline-flex items-center gap-1.5 rounded-full border border-border-subtle bg-surface px-3 py-1.5 text-sm font-medium text-text-primary shadow-xs">
      <span>{label}</span>
      {onRemove ? (
        <button
          type="button"
          aria-label={removeAriaLabel}
          onClick={onRemove}
          className="inline-flex h-5 w-5 cursor-pointer items-center justify-center rounded-full text-text-secondary transition-colors hover:bg-danger/10 hover:text-danger focus-visible:outline-2 focus-visible:outline-brand"
        >
          <X size={13} aria-hidden="true" />
        </button>
      ) : null}
    </span>
  );
}
