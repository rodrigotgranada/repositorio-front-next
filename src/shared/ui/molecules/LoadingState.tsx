import React from "react";
import { LayoutContainer } from "@/shared/ui/atoms/LayoutContainer";
import { Spinner, type SpinnerSize } from "@/shared/ui/atoms/Spinner";
import { Text } from "@/shared/ui/atoms/Text";

export interface LoadingStateProps {
  label?: string;
  size?: SpinnerSize;
}

export function LoadingState({ label = "Carregando conteudo...", size = "md" }: LoadingStateProps) {
  return (
    <LayoutContainer layout="surface" padding="lg" align="center" justify="center" gap="sm">
      <Spinner size={size} label={label} />
      <Text tone="secondary" size="sm">
        {label}
      </Text>
    </LayoutContainer>
  );
}
