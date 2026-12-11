import React from "react";
import type { PublicExperience } from "@/shared/types";
import { Badge } from "@/shared/ui/atoms/Badge";
import { LayoutContainer } from "@/shared/ui/atoms/LayoutContainer";
import { Text } from "@/shared/ui/atoms/Text";
import { Title } from "@/shared/ui/atoms/Title";
import { EmptyState } from "@/shared/ui/molecules/EmptyState";
import { SectionHeader } from "@/shared/ui/molecules/SectionHeader";
import { TagList } from "@/shared/ui/molecules/TagList";
import { formatPeriodPtBr } from "@/shared/utils/date";
import { EXPERIENCE_TIMELINE_CONSTANTS } from "./ExperienceTimeline.constants";

export interface ExperienceTimelineProps {
  experiences: PublicExperience[];
  title?: string;
  subtitle?: string;
}

function parseHighlights(raw: string | null | undefined): string[] {
  if (!raw) {
    return [];
  }
  return raw
    .split(/[,\n]/)
    .map((item) => item.trim())
    .filter(Boolean);
}

function ExperienceItemCard({ item }: { item: PublicExperience }) {
  const period = formatPeriodPtBr(
    item.startDate,
    item.endDate,
    item.current,
    EXPERIENCE_TIMELINE_CONSTANTS.currentLabel
  );
  const typeLabel = EXPERIENCE_TIMELINE_CONSTANTS.typeLabels[item.type];
  const typeTone = EXPERIENCE_TIMELINE_CONSTANTS.typeTones[item.type];
  const subtitle = item.location ? `${item.organization} — ${item.location}` : item.organization;
  const highlights = parseHighlights(item.highlights);

  return (
    <LayoutContainer as="article" layout="card" padding="md" gap="sm">
      <LayoutContainer layout="row-wrap" align="center" justify="between" gap="xs">
        <Badge tone={typeTone}>{typeLabel}</Badge>
        {period ? (
          <Text as="span" size="xs" tone="secondary" weight="medium">
            {period}
          </Text>
        ) : null}
      </LayoutContainer>
      <LayoutContainer layout="stack" gap="xs">
        <Title as="h3" size="md">
          {item.title}
        </Title>
        <Text size="sm" weight="medium" tone="secondary">
          {subtitle}
        </Text>
      </LayoutContainer>
      <Text size="sm" tone="primary">
        {item.description}
      </Text>
      <TagList tags={highlights} tone="neutral" />
    </LayoutContainer>
  );
}

export function ExperienceTimeline({
  experiences,
  title = EXPERIENCE_TIMELINE_CONSTANTS.title,
  subtitle = EXPERIENCE_TIMELINE_CONSTANTS.subtitle,
}: ExperienceTimelineProps) {
  const sorted = [...experiences].sort((a, b) => a.displayOrder - b.displayOrder);

  return (
    <LayoutContainer as="section" layout="stack" gap="md" ariaLabel={title}>
      <SectionHeader eyebrow={EXPERIENCE_TIMELINE_CONSTANTS.eyebrow} title={title} subtitle={subtitle} />
      {sorted.length === 0 ? (
        <EmptyState
          title={EXPERIENCE_TIMELINE_CONSTANTS.emptyTitle}
          description={EXPERIENCE_TIMELINE_CONSTANTS.emptyDescription}
        />
      ) : (
        <LayoutContainer layout="stack" gap="md">
          {sorted.map((item) => (
            <ExperienceItemCard key={item.id} item={item} />
          ))}
        </LayoutContainer>
      )}
    </LayoutContainer>
  );
}
