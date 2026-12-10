"use client";

import React, { useState } from "react";
import { Button, type ButtonSize, type ButtonVariant } from "@/shared/ui/atoms/Button";
import { ConfirmModal } from "./ConfirmModal";

export interface ButtonConfirmProps {
  children: React.ReactNode;
  confirmTitle: string;
  confirmDescription: string;
  confirmLabel?: string;
  cancelLabel?: string;
  variant?: ButtonVariant;
  confirmVariant?: ButtonVariant;
  size?: ButtonSize;
  isLoading?: boolean;
  disabled?: boolean;
  onConfirm: () => void;
}

export function ButtonConfirm({
  children,
  confirmTitle,
  confirmDescription,
  confirmLabel = "Confirmar",
  cancelLabel = "Cancelar",
  variant = "danger",
  confirmVariant = "danger",
  size = "md",
  isLoading = false,
  disabled = false,
  onConfirm,
}: ButtonConfirmProps) {
  const [isOpen, setIsOpen] = useState(false);

  const handleConfirm = () => {
    setIsOpen(false);
    onConfirm();
  };

  return (
    <>
      <Button
        variant={variant}
        size={size}
        isLoading={isLoading}
        disabled={disabled}
        onClick={() => setIsOpen(true)}
      >
        {children}
      </Button>
      <ConfirmModal
        isOpen={isOpen}
        title={confirmTitle}
        description={confirmDescription}
        confirmLabel={confirmLabel}
        cancelLabel={cancelLabel}
        confirmVariant={confirmVariant}
        isLoading={isLoading}
        onConfirm={handleConfirm}
        onCancel={() => setIsOpen(false)}
      />
    </>
  );
}
