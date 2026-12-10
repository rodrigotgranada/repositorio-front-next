"use client";

import React from "react";
import { X } from "lucide-react";

export interface ModalProps {
  isOpen: boolean;
  onClose: () => void;
  title: string;
  children: React.ReactNode;
  footer?: React.ReactNode;
  closeLabel?: string;
}

export function Modal({
  isOpen,
  onClose,
  title,
  children,
  footer,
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
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 p-4 backdrop-blur-xs"
    >
      <div className="w-full max-w-md rounded-xl border border-border-subtle bg-surface p-6 shadow-xl">
        <div className="mb-4 flex items-center justify-between gap-4">
          <h3 id="modal-title" className="text-lg font-semibold text-text-primary">
            {title}
          </h3>
          <button
            type="button"
            aria-label={closeLabel}
            onClick={onClose}
            className="rounded-md p-1 text-text-secondary hover:bg-surface-elevated hover:text-text-primary focus-visible:outline-2 focus-visible:outline-brand"
          >
            <X className="h-5 w-5" />
          </button>
        </div>
        <div className="text-sm text-text-secondary">{children}</div>
        {footer ? <div className="mt-6 flex justify-end gap-3">{footer}</div> : null}
      </div>
    </div>
  );
}
