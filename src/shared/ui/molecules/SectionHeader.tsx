import React from "react";
import { Badge } from "@/shared/ui/atoms/Badge";
import { LayoutContainer } from "@/shared/ui/atoms/LayoutContainer";
import { Text } from "@/shared/ui/atoms/Text";
import { Title } from "@/shared/ui/atoms/Title";

export interface SectionHeaderProps {
  title: string;
  subtitle?: string;
  eyebrow?: string;
  action?: React.ReactNode;
  align?: "start" | "center";
}

export function SectionHeader({
  title,
  subtitle,
  eyebrow,
  action,
  align = "start",
}: SectionHeaderProps) {
  return (
    <LayoutContainer layout="row-wrap" align="end" justify="between" gap="md">
      <LayoutContainer layout="stack" gap="xs" align={align}>
        {eyebrow ? (
          <LayoutContainer layout="row" align="center">
            <Badge tone="primary">{eyebrow}</Badge>
          </LayoutContainer>
        ) : null}
        <Title as="h2" size="xl">
          {title}
        </Title>
        {subtitle ? (
          <Text tone="secondary" size="md">
            {subtitle}
          </Text>
        ) : null}
      </LayoutContainer>
      {action ?? null}
    </LayoutContainer>
  );
}
