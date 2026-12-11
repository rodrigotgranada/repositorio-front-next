import React from "react";
import type { ProfileStackItem } from "@/shared/types";
import { LayoutContainer } from "@/shared/ui/atoms/LayoutContainer";
import { Title } from "@/shared/ui/atoms/Title";
import { EmptyState } from "@/shared/ui/molecules/EmptyState";
import { SectionHeader } from "@/shared/ui/molecules/SectionHeader";
import { TagList } from "@/shared/ui/molecules/TagList";
import { TECH_STACK_CONSTANTS } from "./TechStackSection.constants";

export interface TechStackSectionProps {
  stacks: ProfileStackItem[];
  title?: string;
  subtitle?: string;
}

interface GroupedCategory {
  category: string;
  items: string[];
}

function groupStacksByCategory(stacks: ProfileStackItem[]): GroupedCategory[] {
  const sorted = [...stacks].sort((a, b) => a.displayOrder - b.displayOrder);
  const map = new Map<string, string[]>();

  for (const item of sorted) {
    const existing = map.get(item.category) ?? [];
    existing.push(item.name);
    map.set(item.category, existing);
  }

  return Array.from(map.entries()).map(([category, items]) => ({ category, items }));
}

export function TechStackSection({
  stacks,
  title = TECH_STACK_CONSTANTS.title,
  subtitle = TECH_STACK_CONSTANTS.subtitle,
}: TechStackSectionProps) {
  const groups = groupStacksByCategory(stacks);

  return (
    <LayoutContainer as="section" layout="stack" gap="md" ariaLabel={title}>
      <SectionHeader eyebrow={TECH_STACK_CONSTANTS.eyebrow} title={title} subtitle={subtitle} />
      {groups.length === 0 ? (
        <EmptyState
          title={TECH_STACK_CONSTANTS.emptyTitle}
          description={TECH_STACK_CONSTANTS.emptyDescription}
        />
      ) : (
        <LayoutContainer layout="grid-3" gap="md">
          {groups.map((group) => (
            <LayoutContainer key={group.category} layout="card" padding="md" gap="sm">
              <Title as="h3" size="md">
                {group.category}
              </Title>
              <TagList tags={group.items} />
            </LayoutContainer>
          ))}
        </LayoutContainer>
      )}
    </LayoutContainer>
  );
}
