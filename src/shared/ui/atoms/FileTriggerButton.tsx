"use client";

import React, { useRef } from "react";
import { Upload } from "lucide-react";
import { Button, type ButtonVariant } from "./Button";

export interface FileTriggerButtonProps {
  label: string;
  accept?: string;
  isLoading?: boolean;
  disabled?: boolean;
  variant?: ButtonVariant;
  onFileSelected: (file: File) => void;
}

export function FileTriggerButton({
  label,
  accept = "image/png,image/jpeg,image/webp,application/pdf",
  isLoading = false,
  disabled = false,
  variant = "secondary",
  onFileSelected,
}: FileTriggerButtonProps) {
  const inputRef = useRef<HTMLInputElement | null>(null);

  const handleTrigger = () => {
    inputRef.current?.click();
  };

  const handleChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    const selected = event.target.files?.[0];
    if (selected) {
      onFileSelected(selected);
    }
    event.target.value = "";
  };

  return (
    <>
      <input
        ref={inputRef}
        type="file"
        accept={accept}
        onChange={handleChange}
        className="hidden"
        aria-hidden="true"
      />
      <Button
        variant={variant}
        isLoading={isLoading}
        disabled={disabled}
        leftIcon={<Upload className="h-4 w-4" />}
        onClick={handleTrigger}
      >
        {label}
      </Button>
    </>
  );
}
