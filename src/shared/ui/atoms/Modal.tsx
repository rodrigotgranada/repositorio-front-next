"use client";

import React from "react";
import { X } from "lucide-react";

export type ModalSize = "md" | "lg" | "xl";

export interface ModalProps {
  isOpen: boolean;
  onClose: () => void;
  title: string;
  children: React.ReactNode;
  footer?: React.ReactNode;
  size?: ModalSize;
  closeLabel?: string;
}

const SIZE_CLASSES: Record<ModalSize, string> = {
  md: "max-w-md",
  lg: "max-w-2xl",
  xl: "max-w-4xl",
};

export function Modal({
  isOpen,
  onClose,
  title,
  children,
  footer,
  size = "md",
  closeLabel = "Fechar modal",
}: ModalProps) {
  if (!isOpen) {
    return null;
  }

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="modal-title"
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/70 p-4 backdrop-blur-xs"
    >
      <div
        className={`flex max-h-[calc(100dvh-2rem)] w-full ${SIZE_CLASSES[size]} flex-col rounded-xl border border-border-subtle bg-surface p-5 sm:p-6 shadow-xl`}
      >
        <div className="mb-4 flex shrink-0 items-center justify-between gap-4">
          <h3 id="modal-title" className="text-lg font-semibold text-text-primary">
            {title}
          </h3>
          <button
            type="button"
            aria-label={closeLabel}
            onClick={onClose}
            className="cursor-pointer rounded-md p-1.5 text-text-secondary hover:bg-surface-elevated hover:text-text-primary focus-visible:outline-2 focus-visible:outline-brand"
          >
            <X className="h-5 w-5" />
          </button>
        </div>
        <div className="min-h-0 flex-1 overflow-y-auto text-sm text-text-secondary">{children}</div>
        {footer ? <div className="mt-5 flex shrink-0 justify-end gap-3">{footer}</div> : null}
      </div>
    </div>
  );
}
