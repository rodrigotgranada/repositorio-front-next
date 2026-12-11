"use client";

import React from "react";
import { AlertCircle, RefreshCw } from "lucide-react";
import { Button } from "@/shared/ui/atoms/Button";
import { LayoutContainer } from "@/shared/ui/atoms/LayoutContainer";
import { Text } from "@/shared/ui/atoms/Text";
import { Title } from "@/shared/ui/atoms/Title";

export interface ErrorStateProps {
  title?: string;
  message: string;
  retryLabel?: string;
  onRetry?: () => void;
}

export function ErrorState({
  title = "Nao foi possivel carregar os dados",
  message,
  retryLabel = "Tentar novamente",
  onRetry,
}: ErrorStateProps) {
  return (
    <LayoutContainer layout="card" padding="lg" align="center" gap="sm">
      <AlertCircle size={28} aria-hidden="true" />
      <Title as="h3" size="md">
        {title}
      </Title>
      <Text tone="error" size="sm">
        {message}
      </Text>
      {onRetry ? (
        <Button variant="secondary" size="sm" leftIcon={<RefreshCw size={14} />} onClick={onRetry}>
          {retryLabel}
        </Button>
      ) : null}
    </LayoutContainer>
  );
}
