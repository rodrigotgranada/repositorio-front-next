import React from "react";
import { Inbox } from "lucide-react";
import { LayoutContainer } from "@/shared/ui/atoms/LayoutContainer";
import { Text } from "@/shared/ui/atoms/Text";
import { Title } from "@/shared/ui/atoms/Title";

export interface EmptyStateProps {
  title: string;
  description: string;
  icon?: React.ReactNode;
  action?: React.ReactNode;
}

export function EmptyState({ title, description, icon, action }: EmptyStateProps) {
  return (
    <LayoutContainer layout="card" padding="lg" align="center" gap="sm">
      {icon ?? <Inbox size={28} aria-hidden="true" />}
      <Title as="h3" size="md">
        {title}
      </Title>
      <Text tone="secondary" size="sm">
        {description}
      </Text>
      {action ?? null}
    </LayoutContainer>
  );
}
