"use client";

import React from "react";
import { X } from "lucide-react";
import { Badge, type BadgeTone } from "@/shared/ui/atoms/Badge";
import { Button } from "@/shared/ui/atoms/Button";
import { LayoutContainer } from "@/shared/ui/atoms/LayoutContainer";
import { Text } from "@/shared/ui/atoms/Text";

export type ToastType = "success" | "error" | "info";

export interface ToastProps {
  message: string;
  type?: ToastType;
  onDismiss?: () => void;
  dismissLabel?: string;
}

const BADGE_TONES: Record<ToastType, BadgeTone> = {
  success: "success",
  error: "danger",
  info: "primary",
};

const BADGE_LABELS: Record<ToastType, string> = {
  success: "Sucesso",
  error: "Erro",
  info: "Aviso",
};

export function Toast({
  message,
  type = "info",
  onDismiss,
  dismissLabel = "Fechar notificacao",
}: ToastProps) {
  if (!message) {
    return null;
  }

  return (
    <LayoutContainer layout="card" padding="sm" ariaLabel="Notificacao">
      <LayoutContainer layout="row" align="center" justify="between" gap="sm">
        <LayoutContainer layout="row" align="center" gap="sm">
          <Badge tone={BADGE_TONES[type]}>{BADGE_LABELS[type]}</Badge>
          <Text size="sm" tone="primary">
            {message}
          </Text>
        </LayoutContainer>
        {onDismiss ? (
          <Button variant="ghost" size="sm" ariaLabel={dismissLabel} onClick={onDismiss}>
            <X size={14} />
          </Button>
        ) : null}
      </LayoutContainer>
    </LayoutContainer>
  );
}
