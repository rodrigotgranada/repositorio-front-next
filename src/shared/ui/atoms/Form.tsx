"use client";

import React from "react";

export interface FormProps {
  children: React.ReactNode;
  onSubmit: (event: React.FormEvent<HTMLFormElement>) => void;
  ariaLabel?: string;
  noValidate?: boolean;
}

export function Form({ children, onSubmit, ariaLabel, noValidate = true }: FormProps) {
  return (
    <form
      onSubmit={onSubmit}
      aria-label={ariaLabel}
      noValidate={noValidate}
      className="flex w-full flex-col gap-5"
    >
      {children}
    </form>
  );
}
