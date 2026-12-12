"use client";

import React from "react";
import { X } from "lucide-react";

export type DrawerSize = "md" | "lg" | "xl";

export interface DrawerProps {
  isOpen: boolean;
  onClose: () => void;
  title: string;
  children: React.ReactNode;
  footer?: React.ReactNode;
  size?: DrawerSize;
  closeLabel?: string;
}

const SIZE_CLASSES: Record<DrawerSize, string> = {
  md: "max-w-xl",
  lg: "max-w-3xl",
  xl: "max-w-5xl",
};

export function Drawer({
  isOpen,
  onClose,
  title,
  children,
  footer,
  size = "md",
  closeLabel = "Fechar painel",
}: DrawerProps) {
  if (!isOpen) {
    return null;
  }

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="drawer-title"
      className="fixed inset-0 z-50 flex justify-end bg-black/60 backdrop-blur-xs"
    >
      <div
        className={`flex h-full w-full ${SIZE_CLASSES[size]} flex-col border-l border-border-subtle bg-surface shadow-2xl`}
      >
        <div className="flex items-center justify-between border-b border-border-subtle px-6 py-4">
          <h3 id="drawer-title" className="text-lg font-semibold text-text-primary">
            {title}
          </h3>
          <button
            type="button"
            aria-label={closeLabel}
            onClick={onClose}
            className="cursor-pointer rounded-md p-1 text-text-secondary hover:bg-surface-elevated hover:text-text-primary focus-visible:outline-2 focus-visible:outline-brand"
          >
            <X className="h-5 w-5" />
          </button>
        </div>
        <div className="flex-1 overflow-y-auto px-6 py-5">{children}</div>
        {footer ? (
          <div className="flex justify-end gap-3 border-t border-border-subtle px-6 py-4">{footer}</div>
        ) : null}
      </div>
    </div>
  );
}
