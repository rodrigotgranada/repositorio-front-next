import React from "react";
import { LayoutContainer } from "@/shared/ui/atoms/LayoutContainer";
import { Text } from "@/shared/ui/atoms/Text";

export interface FormFieldProps {
  label: string;
  htmlFor?: string;
  error?: string;
  hint?: string;
  required?: boolean;
  children: React.ReactNode;
}

export function FormField({
  label,
  htmlFor,
  error,
  hint,
  required = false,
  children,
}: FormFieldProps) {
  return (
    <LayoutContainer layout="stack" gap="xs" fullWidth>
      <Text as="label" htmlFor={htmlFor} size="sm" weight="medium" tone="primary">
        {required ? `${label} *` : label}
      </Text>
      {children}
      {error ? (
        <Text as="span" size="xs" tone="error">
          {error}
        </Text>
      ) : null}
      {!error && hint ? (
        <Text as="span" size="xs" tone="secondary">
          {hint}
        </Text>
      ) : null}
    </LayoutContainer>
  );
}
